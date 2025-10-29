import mongoose, { Schema, Document } from 'mongoose';

// Project Content Writing interface
export interface IProjectContentWriting extends Document {
  project_service_id: mongoose.Types.ObjectId;
  business_name?: string;
  content_type?: string;
  content_mapping_file?: string; // file path
  written_content?: string;
  working_hours?: string;
  working_days?: string;
  address?: string;
  city?: string;
  zip_code?: string;
  state?: string;
  email?: string;
  phone_number?: string;
  country?: string;
  admin_access?: string; // hosting/domain
  serving_areas?: string;
  competitors?: string;
  created_at: Date;
  updated_at: Date;
}

// Project Content Writing schema
const ProjectContentWritingSchema: Schema = new Schema({
  project_service_id: {
    type: Schema.Types.ObjectId,
    ref: 'ProjectService',
    required: [true, 'Project Service ID is required'],
    unique: true,
    index: true
  },
  business_name: {
    type: String,
    trim: true,
    maxlength: [200, 'Business name cannot exceed 200 characters']
  },
  content_type: {
    type: String,
    trim: true,
    maxlength: [100, 'Content type cannot exceed 100 characters']
  },
  content_mapping_file: {
    type: String,
    trim: true,
    maxlength: [500, 'Content mapping file path cannot exceed 500 characters']
  },
  written_content: {
    type: String,
    trim: true,
    maxlength: [10000, 'Written content cannot exceed 10000 characters']
  },
  working_hours: {
    type: String,
    trim: true,
    maxlength: [200, 'Working hours cannot exceed 200 characters']
  },
  working_days: {
    type: String,
    trim: true,
    maxlength: [200, 'Working days cannot exceed 200 characters']
  },
  address: {
    type: String,
    trim: true,
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  city: {
    type: String,
    trim: true,
    maxlength: [100, 'City cannot exceed 100 characters']
  },
  zip_code: {
    type: String,
    trim: true,
    maxlength: [20, 'Zip code cannot exceed 20 characters']
  },
  state: {
    type: String,
    trim: true,
    maxlength: [100, 'State cannot exceed 100 characters']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [100, 'Email cannot exceed 100 characters'],
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone_number: {
    type: String,
    trim: true,
    maxlength: [20, 'Phone number cannot exceed 20 characters']
  },
  country: {
    type: String,
    trim: true,
    maxlength: [100, 'Country cannot exceed 100 characters']
  },
  admin_access: {
    type: String,
    trim: true,
    maxlength: [500, 'Admin access cannot exceed 500 characters']
  },
  serving_areas: {
    type: String,
    trim: true,
    maxlength: [500, 'Serving areas cannot exceed 500 characters']
  },
  competitors: {
    type: String,
    trim: true,
    maxlength: [1000, 'Competitors cannot exceed 1000 characters']
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'project_content_writing'
});

// Indexes - project_service_id already has index: true in field definition

// Static methods
ProjectContentWritingSchema.statics.findByProjectService = function(projectServiceId: string) {
  return this.findOne({ project_service_id: projectServiceId }).populate('project_service_id');
};

export default mongoose.model<IProjectContentWriting>('ProjectContentWriting', ProjectContentWritingSchema);
