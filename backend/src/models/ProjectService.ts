import mongoose, { Schema, Document } from 'mongoose';

// Project Service interface (Junction table for Project-Service relationship)
export interface IProjectService extends Document {
  project_id: mongoose.Types.ObjectId;
  service_id: mongoose.Types.ObjectId;
  created_at: Date;
  updated_at: Date;
}

// Project Service schema (Junction table for Project-Service relationship)
const ProjectServiceSchema: Schema = new Schema({
  project_id: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project ID is required'],
    index: true
  },
  service_id: {
    type: Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Service ID is required'],
    index: true
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'project_services'
});

// Compound unique index to prevent duplicate mappings
ProjectServiceSchema.index({ project_id: 1, service_id: 1 }, { unique: true });

// Static methods
ProjectServiceSchema.statics.findByProject = function(projectId: string) {
  return this.find({ project_id: projectId }).populate('service_id');
};

ProjectServiceSchema.statics.findByService = function(serviceId: string) {
  return this.find({ service_id: serviceId }).populate('project_id');
};

ProjectServiceSchema.statics.getServiceUsageStats = function() {
  return this.aggregate([
    {
      $lookup: {
        from: 'services',
        localField: 'service_id',
        foreignField: '_id',
        as: 'service'
      }
    },
    {
      $unwind: '$service'
    },
    {
      $group: {
        _id: '$service._id',
        service_name: { $first: '$service.name' },
        service_description: { $first: '$service.description' },
        usage_count: { $sum: 1 },
        projects: { $addToSet: '$project_id' }
      }
    },
    {
      $project: {
        service_name: 1,
        service_description: 1,
        usage_count: 1,
        unique_projects: { $size: '$projects' }
      }
    },
    {
      $sort: { usage_count: -1 }
    }
  ]);
};

export default mongoose.model<IProjectService>('ProjectService', ProjectServiceSchema);
