import { api } from './client';

export type ProjectServiceMapping = {
  _id: string; // mapping id (project_service_id)
  service_id?: { _id: string; name?: string; description?: string } | string;
};

export type ProjectServicesResponse = {
  success: boolean;
  data: { services: ProjectServiceMapping[] };
} | { services: ProjectServiceMapping[] } | ProjectServiceMapping[];

export async function listProjectServices(projectId: string): Promise<ProjectServiceMapping[]> {
  const res = await api.get<ProjectServicesResponse>(`/admin/projects/${projectId}/services`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  const list = Array.isArray(data) ? data : (data?.services || []);
  return Array.isArray(list) ? list : [];
}
