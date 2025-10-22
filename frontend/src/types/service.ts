// Service Types for Frontend
export interface ProjectService {
  _id: string;
  project_id: string;
  service_name: string;
  service_description?: string;
  created_at: Date;
  updated_at: Date;
}

// Service creation payload
export interface ProjectServicePayload {
  project_id: string;
  service_name: string;
  service_description?: string;
}

// Available service template (for dropdown options)
export interface ServiceTemplate {
  name: string;
  description: string;
  category?: string;
}

// API Response types
export interface ProjectServicesResponse {
  services: ProjectService[];
}

export interface ServiceStatsResponse {
  service_name: string;
  usage_count: number;
  unique_projects: number;
}
