import mongoose, { Schema, Document } from 'mongoose';

export interface IProjectRecurring extends Document {
  project_id: mongoose.Types.ObjectId;
  date: Date;
  amount: number;
  message?: string;
  created_at: Date;
  updated_at: Date;
}

const ProjectRecurringSchema: Schema = new Schema({
  project_id: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
    index: true
  },
  date: {
    type: Date,
    required: true,
    index: true
  },
  amount: {
    type: Number,
    required: true,
    min: [0, 'Amount cannot be negative']
  },
  message: {
    type: String,
    maxlength: [500, 'Message cannot exceed 500 characters']
  }
}, {
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  collection: 'projectrecurrings'
});

ProjectRecurringSchema.index({ project_id: 1, date: -1 });

export default mongoose.model<IProjectRecurring>('ProjectRecurring', ProjectRecurringSchema);
