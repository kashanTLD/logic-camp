import mongoose, { Schema, Document } from 'mongoose';

// Project Google Guarantee interface
export interface IProjectGoogleGuarantee extends Document {
  project_service_id: mongoose.Types.ObjectId;
  license?: string; // file path
  business_llc?: string; // file path
  proof_of_insurance?: string; // file path
  google_my_business_manager_access?: boolean;
  google_my_business_link?: string;
  google_guarantee_percentage?: number;
  images?: string[]; // array of file paths
  category_licences?: string; // file path
  address?: string;
  country?: string;
  state?: string;
  zip_code?: string;
  city?: string;
  created_at: Date;
  updated_at: Date;
}

// Project Google Guarantee schema
const ProjectGoogleGuaranteeSchema: Schema = new Schema({
  project_service_id: {
    type: Schema.Types.ObjectId,
    ref: 'ProjectService',
    required: [true, 'Project Service ID is required'],
    unique: true,
    index: true
  },
  license: {
    type: String,
    trim: true,
    maxlength: [500, 'License file path cannot exceed 500 characters']
  },
  business_llc: {
    type: String,
    trim: true,
    maxlength: [500, 'Business LLC file path cannot exceed 500 characters']
  },
  proof_of_insurance: {
    type: String,
    trim: true,
    maxlength: [500, 'Proof of insurance file path cannot exceed 500 characters']
  },
  google_my_business_manager_access: {
    type: Boolean,
    default: false
  },
  google_my_business_link: {
    type: String,
    trim: true,
    maxlength: [500, 'Google My Business link cannot exceed 500 characters']
  },
  google_guarantee_percentage: {
    type: Number,
    min: [0, 'Google guarantee percentage cannot be negative'],
    max: [100, 'Google guarantee percentage cannot exceed 100']
  },
  images: [{
    type: String,
    trim: true,
    maxlength: [500, 'Image file path cannot exceed 500 characters']
  }],
  category_licences: {
    type: String,
    trim: true,
    maxlength: [500, 'Category licences file path cannot exceed 500 characters']
  },
  address: {
    type: String,
    trim: true,
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  country: {
    type: String,
    trim: true,
    maxlength: [100, 'Country cannot exceed 100 characters']
  },
  state: {
    type: String,
    trim: true,
    maxlength: [100, 'State cannot exceed 100 characters']
  },
  zip_code: {
    type: String,
    trim: true,
    maxlength: [20, 'Zip code cannot exceed 20 characters']
  },
  city: {
    type: String,
    trim: true,
    maxlength: [100, 'City cannot exceed 100 characters']
  }
}, {
  timestamps: { 
    createdAt: 'created_at', 
    updatedAt: 'updated_at' 
  },
  collection: 'project_google_guarantee'
});

// Indexes - project_service_id already has index: true in field definition

// Static methods
ProjectGoogleGuaranteeSchema.statics.findByProjectService = function(projectServiceId: string) {
  return this.findOne({ project_service_id: projectServiceId }).populate('project_service_id');
};

export default mongoose.model<IProjectGoogleGuarantee>('ProjectGoogleGuarantee', ProjectGoogleGuaranteeSchema);
