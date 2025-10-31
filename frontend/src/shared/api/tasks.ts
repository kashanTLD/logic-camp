import { api } from './client';

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';

export type ListTasksParams = {
  projectId: string;
  page?: number;
  limit?: number; // default 10
  status?: TaskStatus | '';
  search?: string;
};

export type TaskListItem = {
  _id: string;
  title: string;
  est_time?: number;
  act_time?: number;
  status: TaskStatus;
  created_at?: string;
  completed_at?: string | null;
  tech_employee_id?: { _id: string; name?: string; email?: string; role?: string } | null;
  project_service_id?: { _id: string; service_id?: { _id: string; name?: string } } | null;
};

export type ListTasksResponse = {
  success: boolean;
  data: {
    tasks: TaskListItem[];
    pagination: { page: number; limit: number; total: number; pages: number };
  };
};

export async function listTasks(params: ListTasksParams): Promise<ListTasksResponse> {
  const { projectId, page = 1, limit = 10, status, search } = params;
  const qs = new URLSearchParams();
  qs.set('project_id', projectId);
  qs.set('page', String(page));
  qs.set('limit', String(limit));
  if (status) qs.set('status', status);
  if (search) qs.set('search', search);

  const res = await api.get<ListTasksResponse>(`/admin/tasks?${qs.toString()}`);
  // API client may wrap data differently; normalize
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ? payload : { success: true, data: payload };
  return data as ListTasksResponse;
}

export type TaskDetail = TaskListItem & {
  description?: string;
  comments?: string;
  project_id?: { _id: string; name?: string } | string;
};

export type TaskResponse = { success: boolean; data: { task: TaskDetail } } | { task: TaskDetail };

export async function getTask(taskId: string): Promise<TaskDetail> {
  const res = await api.get<TaskResponse>(`/admin/tasks/${taskId}`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}

export async function updateTask(taskId: string, body: Partial<{ title: string; description: string; comments: string; status: TaskStatus; est_time: number; act_time: number; project_service_id: string; }>): Promise<TaskDetail> {
  const res = await api.put<TaskResponse>(`/admin/tasks/${taskId}`, body);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}

export async function assignTask(taskId: string, tech_employee_id: string): Promise<TaskDetail> {
  const res = await api.put<TaskResponse>(`/admin/tasks/${taskId}/assign`, { tech_employee_id });
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}

export async function completeTask(taskId: string): Promise<TaskDetail> {
  const res = await api.put<TaskResponse>(`/admin/tasks/${taskId}/complete`);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}

export async function addTime(taskId: string, hours: number): Promise<TaskDetail> {
  const res = await api.put<TaskResponse>(`/admin/tasks/${taskId}/time`, { hours });
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}

export async function deleteTask(taskId: string): Promise<void> {
  await api.delete(`/admin/tasks/${taskId}`);
}

export async function createTask(body: {
  project_service_id: string;
  tech_employee_id?: string;
  title: string;
  description?: string;
  comments?: string;
  est_time?: number;
  status?: TaskStatus;
}): Promise<TaskDetail> {
  const res = await api.post<TaskResponse>(`/admin/tasks`, body);
  const payload: any = (res as any)?.data ?? res;
  const data = payload?.data ?? payload;
  return (data?.task || data) as TaskDetail;
}
