// Task Types for Frontend
export interface Task {
  _id: string;
  project_id: string;
  goal_id?: string;
  tech_employee_id?: string;
  title: string;
  description?: string;
  comments?: string;
  est_time?: number;
  act_time?: number;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  completed_at?: Date;
  created_at: Date;
  updated_at: Date;
}

// Task with populated fields for display
export interface TaskDisplay extends Omit<Task, 'project_id' | 'goal_id' | 'tech_employee_id'> {
  project_name?: string;
  goal_title?: string;
  tech_employee_name?: string;
  tech_employee_email?: string;
  time_variance?: number;
  time_efficiency?: number;
}

// Task creation/update payload
export interface TaskPayload {
  project_id: string;
  goal_id?: string;
  tech_employee_id?: string;
  title: string;
  description?: string;
  comments?: string;
  est_time?: number;
  act_time?: number;
  status?: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
}

// API Response types
export interface TasksResponse {
  tasks: TaskDisplay[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface TaskResponse {
  task: TaskDisplay;
}
