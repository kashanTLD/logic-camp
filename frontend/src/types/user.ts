// User Types for Frontend
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'tech' | 'sales' | 'support';
  designation: string;
  phone_number: string;
  department: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

// User creation/update payload
export interface UserPayload {
  name: string;
  email: string;
  password?: string; // Optional for updates
  role: 'admin' | 'manager' | 'tech' | 'sales' | 'support';
  designation: string;
  phone_number: string;
  department: string;
  is_active?: boolean;
}

// API Response types
export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface UserResponse {
  user: User;
}

export interface UserStatsResponse {
  total: number;
  active: number;
  inactive: number;
  by_role: {
    admin: number;
    manager: number;
    tech: number;
    sales: number;
    support: number;
  };
  by_department: Record<string, number>;
}
