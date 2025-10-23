// Upsell interfaces for frontend
export interface Upsell {
  _id: string;
  project_id: string;
  service_name: string;
  project_name: string;
  sale_amount: number;
  upsell_amount: number;
  total_amount: number;
  payment_status: 'paid' | 'pending' | 'failed' | 'refunded';
  payment_date?: Date;
  comments?: string;
  created_at: Date;
  updated_at: Date;
}

export interface UpsellPayload {
  project_id: string;
  service_name: string;
  project_name: string;
  sale_amount: number;
  upsell_amount: number;
  payment_status: 'paid' | 'pending' | 'failed' | 'refunded';
  payment_date?: Date;
  comments?: string;
}

export interface UpsellsResponse {
  success: boolean;
  data: Upsell[];
  message?: string;
}

export interface UpsellResponse {
  success: boolean;
  data: Upsell;
  message?: string;
}

export interface UpsellStats {
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  failedAmount: number;
  totalUpsells: number;
}
