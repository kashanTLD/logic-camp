// Project Types for Frontend
export interface Project {
  _id: string;
  customer_id: string;
  manager_id: string;
  support_id: string;
  name: string;
  description?: string;
  status: 'planning' | 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  services: string[];
  goals?: string[];
  total_amount?: number;
  sale_price?: number;
  monthly_recurring_amount?: number;
  monthly_recurring_date?: Date;
  end_date?: Date;
  priority: 'low' | 'medium' | 'high' | 'critical';
  customer_reviews?: string;
  support_reviews?: string;
  tech_reviews?: string;
  activation_date?: Date;
  project_comments?: string;
  created_at: Date;
  updated_at: Date;
}

// Project with populated fields for display
export interface ProjectDisplay extends Omit<Project, 'customer_id' | 'manager_id' | 'support_id'> {
  customer_name?: string;
  manager_name?: string;
  support_name?: string;
  status_name: string;
  status_color?: string;
}

// Project creation/update payload
export interface ProjectPayload {
  customer_id: string;
  manager_id: string;
  support_id: string;
  name: string;
  description?: string;
  status?: 'planning' | 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  services?: string[];
  total_amount?: number;
  sale_price?: number;
  monthly_recurring_amount?: number;
  monthly_recurring_date?: Date;
  end_date?: Date;
  priority?: 'low' | 'medium' | 'high' | 'critical';
}

// API Response types
export interface ProjectsResponse {
  projects: ProjectDisplay[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ProjectResponse {
  project: ProjectDisplay;
  tasks?: any[];
  progress?: number;
}
