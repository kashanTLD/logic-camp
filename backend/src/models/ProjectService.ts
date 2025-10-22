import mongoose, { Schema, Document } from 'mongoose';

// Project Service interface (Central Services Catalog)
export interface IProjectService extends Document {
  service_name: string;
  service_description: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// Project Service schema (Central Services Catalog)
const ProjectServiceSchema: Schema = new Schema({
  service_name: {
    type: String,
    required: [true, 'Service name is required'],
    unique: true,
    trim: true,
    maxlength: [100, 'Service name cannot exceed 100 characters'],
    index: true
  },
  service_description: {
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
  collection: 'project_services'
});

// Indexes
ProjectServiceSchema.index({ service_name: 1, is_active: 1 });

// Static methods
ProjectServiceSchema.statics.findActive = function() {
  return this.find({ is_active: true }).sort({ service_name: 1 });
};

ProjectServiceSchema.statics.findByName = function(serviceName: string) {
  return this.findOne({ 
    service_name: new RegExp(`^${serviceName}$`, 'i'),
    is_active: true 
  });
};

ProjectServiceSchema.statics.searchServices = function(searchTerm: string) {
  return this.find({
    $or: [
      { service_name: new RegExp(searchTerm, 'i') },
      { service_description: new RegExp(searchTerm, 'i') }
    ],
    is_active: true
  }).sort({ service_name: 1 });
};

export default mongoose.model<IProjectService>('ProjectService', ProjectServiceSchema);
