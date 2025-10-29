import mongoose, { Schema, Document } from 'mongoose';

// Project SEO Service interface
export interface IProjectSeoService extends Document {
  project_service_id: mongoose.Types.ObjectId;
  business_locations?: string[];
  owner_name?: string;
  client_services?: string[];
  keywords?: string[];
  phone_number?: string;
  email?: string;
  website_link?: string;
  social_links?: string;
  competitor_list?: string;
  working_hours?: string;
  working_days?: string;
  address?: string;
  city?: string;
  zip_code?: string;
  state?: string;
  country?: string;
  created_at: Date;
  updated_at: Date;
}

// Project SEO Service schema
const ProjectSeoServiceSchema: Schema = new Schema({
  project_service_id: {
    type: Schema.Types.ObjectId,
    ref: 'ProjectService',
    required: [true, 'Project Service ID is required'],
    unique: true,
    index: true
  },
  business_locations: [{
    type: String,
    trim: true,
    maxlength: [200, 'Business location cannot exceed 200 characters']
  }],
  owner_name: {
    type: String,
    trim: true,
    maxlength: [100, 'Owner name cannot exceed 100 characters']
  },
  client_services: [{
    type: String,
    trim: true,
    maxlength: [200, 'Client service cannot exceed 200 characters']
  }],
  keywords: [{
    type: String,
    trim: true,
    maxlength: [100, 'Keyword cannot exceed 100 characters']
  }],
  phone_number: {
    type: String,
    trim: true,
    maxlength: [20, 'Phone number cannot exceed 20 characters']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [100, 'Email cannot exceed 100 characters'],
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  website_link: {
    type: String,
    trim: true,
    maxlength: [500, 'Website link cannot exceed 500 characters']
  },
  social_links: {
    type: String,
    trim: true,
    maxlength: [1000, 'Social links cannot exceed 1000 characters']
  },
  competitor_list: {
    type: String,
    trim: true,
    maxlength: [1000, 'Competitor list cannot exceed 1000 characters']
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
  country: {
    type: String,
    trim: true,
    maxlength: [100, 'Country cannot exceed 100 characters']
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'project_seo_service'
});

// Indexes - project_service_id already has index: true in field definition

// Static methods
ProjectSeoServiceSchema.statics.findByProjectService = function(projectServiceId: string) {
  return this.findOne({ project_service_id: projectServiceId }).populate('project_service_id');
};

export default mongoose.model<IProjectSeoService>('ProjectSeoService', ProjectSeoServiceSchema);
