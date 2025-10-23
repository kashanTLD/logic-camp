// Recurring interfaces for frontend
export interface Recurring {
  _id: string;
  project_id: string;
  customer_id: string;
  customer_name: string;
  plan_name: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'paused' | 'cancelled' | 'pending';
  start_date: Date;
  next_billing_date: Date;
  billing_day: number;
  auto_renew: boolean;
  payment_method?: string;
  project_name?: string;
  created_at: Date;
  updated_at: Date;
}

export interface RecurringPayload {
  project_id: string;
  customer_id: string;
  plan_name: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'paused' | 'cancelled' | 'pending';
  start_date: Date;
  billing_day: number;
  auto_renew: boolean;
  payment_method?: string;
}

export interface RecurringsResponse {
  success: boolean;
  data: Recurring[];
  message?: string;
}

export interface RecurringResponse {
  success: boolean;
  data: Recurring;
  message?: string;
}

export interface RecurringStats {
  totalRecurringAmount: number;
  activeRecurringDeals: number;
  averageDealValue: number;
  churnRate: number;
}
