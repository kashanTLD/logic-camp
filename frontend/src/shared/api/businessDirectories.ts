import { api } from './client';

export type BDStatus = 'prospecting' | 'contacted' | 'interested' | 'not_interested';

export type ListBDParams = {
  page?: number;
  limit?: number; // default 10
  search?: string;
  status?: BDStatus | '';
  industry?: string;
  country?: string;
  agent_id?: string;
  sort?: string; // e.g., created_at:desc, business_name:asc
};

export type BusinessDirectoryItem = {
  _id: string;
  agent_id?: { _id: string; name?: string; email?: string; role?: string } | string | null;
  owner_name?: string;
  business_name: string;
  source?: string;
  email?: string;
  phone_number?: string;
  status: BDStatus;
  address?: string;
  country?: string;
  postal_code?: string;
  industry?: string;
  website?: string;
  created_at?: string;
  updated_at?: string;
};

export type ListBDResponse = {
  success: boolean;
  data: {
    items: BusinessDirectoryItem[];
    pagination: { page: number; limit: number; total: number; pages: number };
  };
};

export async function listDirectories(params: ListBDParams = {}): Promise<ListBDResponse> {
  const { page = 1, limit = 10, search, status, industry, country, agent_id, sort } = params;
  const qs = new URLSearchParams();
  qs.set('page', String(page));
  qs.set('limit', String(limit));
  if (search) qs.set('search', search);
  if (status) qs.set('status', status);
  if (industry) qs.set('industry', industry);
  if (country) qs.set('country', country);
  if (agent_id) qs.set('agent_id', agent_id);
  if (sort) qs.set('sort', sort);

  const res = await api.get<ListBDResponse>(`/admin/business-directories?${qs.toString()}`);
  const payload: any = (res as any)?.data ?? res;
  // Normalize to always return { success, data }
  const normalized = payload?.data ? payload : { success: true, data: payload };
  return normalized as ListBDResponse;
}

export type BDResponse = { success: boolean; data: { item: BusinessDirectoryItem } } | { item: BusinessDirectoryItem };

export async function getDirectory(id: string): Promise<BusinessDirectoryItem> {
  const res = await api.get<BDResponse>(`/admin/business-directories/${id}`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.item || data) as BusinessDirectoryItem;
}

export async function createDirectory(body: Partial<BusinessDirectoryItem>): Promise<BusinessDirectoryItem> {
  const res = await api.post<BDResponse>(`/admin/business-directories`, body);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.item || data) as BusinessDirectoryItem;
}

export async function updateDirectory(id: string, body: Partial<BusinessDirectoryItem>): Promise<BusinessDirectoryItem> {
  const res = await api.put<BDResponse>(`/admin/business-directories/${id}`, body);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.item || data) as BusinessDirectoryItem;
}

export async function deleteDirectory(id: string): Promise<void> {
  await api.delete(`/admin/business-directories/${id}`);
}
