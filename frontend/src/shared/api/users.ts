import { api } from './client';

export type User = {
  _id: string;
  name?: string;
  email?: string;
  role?: string;
};

export type ListUsersResponse = {
  success: boolean;
  data: {
    users: User[];
    pagination: { page: number; limit: number; total: number; pages: number };
  };
} | {
  users: User[];
  pagination?: { page: number; limit: number; total: number; pages: number };
};

export async function listUsers(page = 1, limit = 50): Promise<{ users: User[]; pagination?: any }> {
  const qs = new URLSearchParams();
  qs.set('page', String(page));
  qs.set('limit', String(limit));
  const res = await api.get<ListUsersResponse>(`/admin/users?${qs.toString()}`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  const users = Array.isArray(data?.users) ? data.users : Array.isArray(data) ? data : [];
  return { users, pagination: data?.pagination };
}
