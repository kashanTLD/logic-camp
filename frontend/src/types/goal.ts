// Goal Types for Frontend
export interface Goal {
  _id: string;
  project_id: string;
  support_employee_id?: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  files: string[];
  created_at: Date;
  updated_at: Date;
}

// Goal with populated fields for display
export interface GoalDisplay extends Omit<Goal, 'project_id' | 'support_employee_id'> {
  project_name?: string;
  support_employee_name?: string;
  expected_revenue?: number;
  project_amount?: number;
  completed?: boolean;
  deadline?: Date;
}

// Goal creation/update payload
export interface GoalPayload {
  project_id: string;
  support_employee_id?: string;
  title: string;
  description?: string;
  status?: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
}

// API Response types
export interface GoalsResponse {
  goals: GoalDisplay[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface GoalResponse {
  goal: GoalDisplay;
}
