import mongoose, { Schema, Document } from 'mongoose';

// Recurring interface
export interface IRecurring extends Document {
  project_id: mongoose.Types.ObjectId;
  customer_id: mongoose.Types.ObjectId;
  plan_name: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'paused' | 'cancelled' | 'pending';
  start_date: Date;
  next_billing_date: Date;
  last_billing_date?: Date;
  billing_day: number;
  auto_renew: boolean;
  payment_method?: string;
  discount_percentage?: number;
  discount_amount?: number;
  trial_end_date?: Date;
  cancellation_date?: Date;
  cancellation_reason?: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

// Recurring schema
const RecurringSchema: Schema = new Schema({
  project_id: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project ID is required'],
    index: true
  },
  customer_id: {
    type: Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Customer ID is required'],
    index: true
  },
  plan_name: {
    type: String,
    required: [true, 'Plan name is required'],
    trim: true,
    maxlength: [100, 'Plan name cannot exceed 100 characters']
  },
  amount: {
    type: Number,
    required: [true, 'Recurring amount is required'],
    min: [0, 'Amount cannot be negative'],
    validate: {
      validator: function(v: number) {
        return v > 0;
      },
      message: 'Recurring amount must be greater than zero'
    }
  },
  frequency: {
    type: String,
    enum: {
      values: ['monthly', 'quarterly', 'yearly'],
      message: 'Frequency must be one of: monthly, quarterly, yearly'
    },
    required: [true, 'Billing frequency is required'],
    index: true
  },
  status: {
    type: String,
    enum: {
      values: ['active', 'paused', 'cancelled', 'pending'],
      message: 'Status must be one of: active, paused, cancelled, pending'
    },
    default: 'pending',
    index: true
  },
  start_date: {
    type: Date,
    required: [true, 'Start date is required'],
    index: true
  },
  next_billing_date: {
    type: Date,
    required: [true, 'Next billing date is required'],
    index: true
  },
  last_billing_date: {
    type: Date,
    index: true
  },
  billing_day: {
    type: Number,
    required: [true, 'Billing day is required'],
    min: [1, 'Billing day must be between 1 and 31'],
    max: [31, 'Billing day must be between 1 and 31']
  },
  auto_renew: {
    type: Boolean,
    default: true
  },
  payment_method: {
    type: String,
    trim: true,
    maxlength: [50, 'Payment method cannot exceed 50 characters']
  },
  discount_percentage: {
    type: Number,
    min: [0, 'Discount percentage cannot be negative'],
    max: [100, 'Discount percentage cannot exceed 100']
  },
  discount_amount: {
    type: Number,
    min: [0, 'Discount amount cannot be negative']
  },
  trial_end_date: {
    type: Date
  },
  cancellation_date: {
    type: Date
  },
  cancellation_reason: {
    type: String,
    trim: true,
    maxlength: [500, 'Cancellation reason cannot exceed 500 characters']
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'recurring_plans'
});

// Compound indexes
RecurringSchema.index({ project_id: 1, status: 1 });
RecurringSchema.index({ customer_id: 1, status: 1 });
RecurringSchema.index({ status: 1, next_billing_date: 1 });
RecurringSchema.index({ frequency: 1, status: 1 });

// Virtual for effective amount (after discounts)
RecurringSchema.virtual('effective_amount').get(function() {
  let effectiveAmount = this.amount;
  
  if (this.discount_amount) {
    effectiveAmount -= this.discount_amount;
  } else if (this.discount_percentage) {
    effectiveAmount -= (this.amount * this.discount_percentage / 100);
  }
  
  return Math.max(0, effectiveAmount);
});

// Virtual for days until next billing
RecurringSchema.virtual('days_until_next_billing').get(function() {
  const now = new Date();
  const nextBilling = new Date(this.next_billing_date as Date);
  const diffTime = nextBilling.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for subscription age in months
RecurringSchema.virtual('subscription_age_months').get(function() {
  const now = new Date();
  const start = new Date(this.start_date as Date);
  const diffTime = now.getTime() - start.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30.44)); // Average days per month
});

// Pre-save middleware
RecurringSchema.pre('save', function(next) {
  // Calculate next billing date based on frequency
  if (this.isModified('frequency') || this.isModified('start_date') || this.isNew) {
    this.calculateNextBillingDate();
  }
  
  // Set cancellation date when status changes to cancelled
  if (this.isModified('status') && this.status === 'cancelled' && !this.cancellation_date) {
    this.cancellation_date = new Date();
  }
  
  next();
});

// Instance methods
RecurringSchema.methods.toJSON = function() {
  const recurringObject = this.toObject({ virtuals: true });
  return recurringObject;
};

RecurringSchema.methods.calculateNextBillingDate = function() {
  const startDate = new Date(this.start_date);
  const now = new Date();
  let nextBilling = new Date(startDate);
  
  // Set to the billing day of the month
  nextBilling.setDate(this.billing_day);
  
  // If start date is after billing day, move to next period
  if (startDate.getDate() > this.billing_day) {
    this.addBillingPeriod(nextBilling);
  }
  
  // Keep adding periods until we're in the future
  while (nextBilling <= now) {
    this.addBillingPeriod(nextBilling);
  }
  
  this.next_billing_date = nextBilling;
  return nextBilling;
};

RecurringSchema.methods.addBillingPeriod = function(date: Date) {
  switch (this.frequency) {
    case 'monthly':
      date.setMonth(date.getMonth() + 1);
      break;
    case 'quarterly':
      date.setMonth(date.getMonth() + 3);
      break;
    case 'yearly':
      date.setFullYear(date.getFullYear() + 1);
      break;
  }
  
  // Handle month overflow (e.g., Jan 31 + 1 month = Feb 28/29)
  if (date.getDate() !== this.billing_day) {
    date.setDate(0); // Go to last day of previous month
  }
};

RecurringSchema.methods.pause = function(reason?: string) {
  this.status = 'paused';
  if (reason) {
    this.notes = (this.notes ? this.notes + '\n' : '') + `Paused: ${reason}`;
  }
  return this.save();
};

RecurringSchema.methods.resume = function() {
  this.status = 'active';
  this.calculateNextBillingDate();
  return this.save();
};

RecurringSchema.methods.cancel = function(reason?: string) {
  this.status = 'cancelled';
  this.cancellation_date = new Date();
  this.cancellation_reason = reason;
  return this.save();
};

RecurringSchema.methods.processBilling = function() {
  this.last_billing_date = new Date();
  this.calculateNextBillingDate();
  return this.save();
};

// Static methods
RecurringSchema.statics.findByProject = function(projectId: string) {
  return this.find({ project_id: projectId }).sort({ created_at: -1 });
};

RecurringSchema.statics.findByCustomer = function(customerId: string) {
  return this.find({ customer_id: customerId }).sort({ created_at: -1 });
};

RecurringSchema.statics.findActiveSubscriptions = function() {
  return this.find({ status: 'active' })
    .populate('project_id', 'name')
    .populate('customer_id', 'name email')
    .sort({ next_billing_date: 1 });
};

RecurringSchema.statics.findDueForBilling = function(days = 0) {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + days);
  
  return this.find({
    status: 'active',
    next_billing_date: { $lte: dueDate }
  })
  .populate('project_id', 'name')
  .populate('customer_id', 'name email')
  .sort({ next_billing_date: 1 });
};

RecurringSchema.statics.getRecurringStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        total_amount: { $sum: '$amount' },
        avg_amount: { $avg: '$amount' }
      }
    }
  ]);
};

RecurringSchema.statics.getMonthlyRecurringRevenue = function() {
  return this.aggregate([
    {
      $match: {
        status: 'active'
      }
    },
    {
      $group: {
        _id: '$frequency',
        total_subscriptions: { $sum: 1 },
        total_amount: { $sum: '$amount' },
        monthly_revenue: {
          $sum: {
            $switch: {
              branches: [
                { case: { $eq: ['$frequency', 'monthly'] }, then: '$amount' },
                { case: { $eq: ['$frequency', 'quarterly'] }, then: { $divide: ['$amount', 3] } },
                { case: { $eq: ['$frequency', 'yearly'] }, then: { $divide: ['$amount', 12] } }
              ],
              default: 0
            }
          }
        }
      }
    }
  ]);
};

RecurringSchema.statics.getChurnRate = function(months = 12) {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);
  
  return this.aggregate([
    {
      $match: {
        created_at: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$created_at' },
          month: { $month: '$created_at' }
        },
        total_subscriptions: { $sum: 1 },
        cancelled_subscriptions: {
          $sum: {
            $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0]
          }
        }
      }
    },
    {
      $project: {
        total_subscriptions: 1,
        cancelled_subscriptions: 1,
        churn_rate: {
          $multiply: [
            { $divide: ['$cancelled_subscriptions', '$total_subscriptions'] },
            100
          ]
        }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    }
  ]);
};

export default mongoose.model<IRecurring>('Recurring', RecurringSchema);
