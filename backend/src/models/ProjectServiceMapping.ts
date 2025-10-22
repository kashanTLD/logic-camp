import mongoose, { Schema, Document } from 'mongoose';

// Project Service Mapping interface (Junction Table)
export interface IProjectServiceMapping extends Document {
  project_id: mongoose.Types.ObjectId;
  service_id: mongoose.Types.ObjectId;
  created_at: Date;
  updated_at: Date;
}

// Project Service Mapping schema (Junction Table)
const ProjectServiceMappingSchema: Schema = new Schema({
  project_id: {
    type: Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project ID is required'],
    index: true
  },
  service_id: {
    type: Schema.Types.ObjectId,
    ref: 'ProjectService',
    required: [true, 'Service ID is required'],
    index: true
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'project_service_mappings'
});

// Compound unique index to prevent duplicate mappings
ProjectServiceMappingSchema.index({ project_id: 1, service_id: 1 }, { unique: true });

// Static methods
ProjectServiceMappingSchema.statics.findByProject = function(projectId: string) {
  return this.find({ project_id: projectId }).populate('service_id');
};

ProjectServiceMappingSchema.statics.findByService = function(serviceId: string) {
  return this.find({ service_id: serviceId }).populate('project_id');
};

ProjectServiceMappingSchema.statics.getServiceUsageStats = function() {
  return this.aggregate([
    {
      $lookup: {
        from: 'project_services',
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
        service_name: { $first: '$service.service_name' },
        service_description: { $first: '$service.service_description' },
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

export default mongoose.model<IProjectServiceMapping>('ProjectServiceMapping', ProjectServiceMappingSchema);
