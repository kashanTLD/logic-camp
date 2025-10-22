// Dashboard API Response Types
export interface DashboardOverview {
  users: {
    total: number;
    active: number;
  };
  customers: {
    total: number;
    active: number;
  };
  leads: {
    total: number;
    new: number;
  };
  projects: {
    total: number;
    active: number;
  };
  tasks: {
    total: number;
    completed: number;
  };
  goals: {
    total: number;
  };
}

export interface ActivityLog {
  _id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  changed_by: string;
  changes?: any;
  created_at: string;
}

export interface DashboardOverviewResponse {
  overview: DashboardOverview;
  recent_activity: ActivityLog[];
}

// Team Performance Types
export interface TeamMember {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'support' | 'tech' | 'manager';
  department?: string;
  task_count: number;
  completed_tasks: number;
  task_completion_rate: number;
  goal_count: number;
  lead_count: number;
  converted_leads: number;
  lead_conversion_rate: number;
  project_count: number;
}

export interface TeamPerformanceResponse {
  team_performance: TeamMember[];
}

// User Management Types
export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'sales' | 'support' | 'tech' | 'manager';
  phone_number?: string;
  department?: string;
  designation?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UsersPaginationResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Dashboard Statistics for UI
export interface DashboardStat {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
}

// Employee Display Type (for table)
export interface EmployeeDisplay {
  _id: string;
  name: string;
  email: string;
  role: string;
  designation?: string;
  department?: string;
  phone_number?: string;
  is_active: boolean;
  last_activity?: string;
}
