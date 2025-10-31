import { api } from './client';

export type ActivityLog = {
  _id: string;
  changed_by: { _id: string; name?: string; email?: string; role?: string } | string;
  entity_id: string;
  entity_type: string;
  action: 'create' | 'update' | 'delete' | 'view';
  old_data?: any;
  new_data?: any;
  created_at: string;
};

export type ListParams = {
  page?: number;
  limit?: number;
  entity_type?: string;
  entity_id?: string;
  action?: 'create' | 'update' | 'delete' | 'view' | '';
  user_id?: string;
  start_date?: string; // ISO
  end_date?: string;   // ISO
};

export type ListResponse = {
  success: boolean;
  data: {
    logs: ActivityLog[];
    pagination: { page: number; limit: number; total: number; pages: number };
  };
};

export async function listActivityLogs(params: ListParams): Promise<ListResponse> {
  const query = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v).length > 0) query.append(k, String(v));
  });
  const res = await api.get(`/admin/activity?${query.toString()}`);
  return (res as any).data ?? res;
}

export async function deleteActivityLog(id: string): Promise<void> {
  await api.delete(`/admin/activity/${id}`);
}

export async function deleteAllActivityLogs(): Promise<{ success: boolean; message?: string } | any> {
  const res = await api.delete('/admin/activity');
  return (res as any).data ?? res;
}
