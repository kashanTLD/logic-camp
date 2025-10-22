// Customer Types for Frontend
export interface Customer {
  _id: string;
  name: string;
  company_name?: string;
  email?: string;
  phone_number?: string;
  status: 'active' | 'inactive' | 'potential';
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

// Customer creation/update payload
export interface CustomerPayload {
  name: string;
  company_name?: string;
  email?: string;
  phone_number?: string;
  status?: 'active' | 'inactive' | 'potential';
  notes?: string;
}

// API Response types
export interface CustomersResponse {
  customers: Customer[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CustomerResponse {
  customer: Customer;
  projects?: any[];
  leads?: any[];
}
