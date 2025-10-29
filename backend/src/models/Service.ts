import mongoose, { Schema, Document } from 'mongoose';

// Service interface (Central Services Catalog)
export interface IService extends Document {
  name: string;
  description: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// Service schema (Central Services Catalog)
const ServiceSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    unique: true,
    trim: true,
    maxlength: [100, 'Service name cannot exceed 100 characters'],
    index: true
  },
  description: {
    type: String,
    required: [true, 'Service description is required'],
    trim: true,
    maxlength: [500, 'Service description cannot exceed 500 characters']
  },
  is_active: {
    type: Boolean,
    default: true,
    index: true
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'services'
});

// Indexes
ServiceSchema.index({ name: 1, is_active: 1 });

// Static methods
ServiceSchema.statics.findActive = function() {
  return this.find({ is_active: true }).sort({ name: 1 });
};

ServiceSchema.statics.findByName = function(serviceName: string) {
  return this.findOne({ 
    name: new RegExp(`^${serviceName}$`, 'i'),
    is_active: true 
  });
};

ServiceSchema.statics.searchServices = function(searchTerm: string) {
  return this.find({
    $or: [
      { name: new RegExp(searchTerm, 'i') },
      { description: new RegExp(searchTerm, 'i') }
    ],
    is_active: true
  }).sort({ name: 1 });
};

export default mongoose.model<IService>('Service', ServiceSchema);
