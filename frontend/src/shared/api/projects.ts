import { api } from './client';
import type { User } from './users';

export type ProjectTeamResponse = {
  success: boolean;
  data: { team_members: User[] };
} | { team_members: User[] } | User[];

export async function listProjectTeam(projectId: string): Promise<User[]> {
  const res = await api.get<ProjectTeamResponse>(`/admin/projects/${projectId}/team`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  const list = Array.isArray(data) ? data : (data?.team_members || []);
  return Array.isArray(list) ? list : [];
}

export type ProjectUpdateBody = Partial<{
  name: string;
  description: string;
  status: string;
  sale_price: number;
  monthly_recurring_amount: number;
  monthly_recurring_date: number;
  end_date: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  quicklinks: Array<{ title: string; link: string }>;
}>;

export async function updateProject(projectId: string, body: ProjectUpdateBody): Promise<any> {
  const res = await api.put(`/admin/projects/${projectId}`, body);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return data?.project || data;
}
