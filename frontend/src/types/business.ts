// Business Directory Types
export interface Business {
  _id: string;
  business_name: string;
  owner_name?: string;
  email?: string;
  phone_number?: string;
  status: 'prospecting' | 'contacted' | 'interested' | 'not_interested';
  industry?: string;
  website?: string;
  address?: string;
  country?: string;
  postal_code?: string;
  source?: string;
  agent_id?: string;
  agent_name?: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

export interface BusinessPayload {
  business_name: string;
  owner_name?: string;
  email?: string;
  phone_number?: string;
  status: 'prospecting' | 'contacted' | 'interested' | 'not_interested';
  industry?: string;
  website?: string;
  address?: string;
  country?: string;
  postal_code?: string;
  source?: string;
  agent_id?: string;
  notes?: string;
}

export interface BusinessResponse {
  success: boolean;
  data: Business;
  message?: string;
}

export interface BusinessListResponse {
  success: boolean;
  data: Business[];
  total: number;
  page: number;
  limit: number;
  message?: string;
}

export interface BusinessStats {
  total: number;
  prospecting: number;
  contacted: number;
  interested: number;
  not_interested: number;
}

// Form validation types
export interface BusinessFormErrors {
  business_name?: string;
  owner_name?: string;
  email?: string;
  phone_number?: string;
  status?: string;
  industry?: string;
  website?: string;
  address?: string;
  country?: string;
  postal_code?: string;
  source?: string;
  notes?: string;
}
