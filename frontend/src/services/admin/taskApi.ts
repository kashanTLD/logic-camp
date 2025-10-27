import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { TaskDisplay, TaskPayload, TasksResponse, TaskResponse } from '../../types/task';

export class TaskApiService {
  private basePath = '/admin/tasks';

  // Get all tasks with pagination and filters
  async getTasks(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    project_id?: string;
    goal_id?: string;
    tech_employee_id?: string;
  }): Promise<ApiResponse<TasksResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.project_id) searchParams.append('project_id', params.project_id);
    if (params?.goal_id) searchParams.append('goal_id', params.goal_id);
    if (params?.tech_employee_id) searchParams.append('tech_employee_id', params.tech_employee_id);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${this.basePath}?${queryString}` : this.basePath;
    
    return apiClient.get<TasksResponse>(endpoint);
  }

  // Get task by ID
  async getTaskById(id: string): Promise<ApiResponse<TaskResponse>> {
    return apiClient.get<TaskResponse>(`${this.basePath}/${id}`);
  }

  // Create new task
  async createTask(taskData: TaskPayload): Promise<ApiResponse<{ task: TaskDisplay }>> {
    return apiClient.post<{ task: TaskDisplay }>(this.basePath, taskData);
  }

  // Update existing task
  async updateTask(id: string, taskData: Partial<TaskPayload>): Promise<ApiResponse<{ task: TaskDisplay }>> {
    return apiClient.put<{ task: TaskDisplay }>(`${this.basePath}/${id}`, taskData);
  }

  // Delete task
  async deleteTask(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }
}

export const taskApi = new TaskApiService();
