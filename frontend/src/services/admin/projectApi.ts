import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { ProjectDisplay, ProjectPayload, ProjectsResponse, ProjectResponse } from '../../types/project';

export class ProjectApiService {
  private basePath = '/admin/projects';

  // Get all projects with pagination and filters
  async getProjects(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    priority?: string;
    manager_id?: string;
  }): Promise<ApiResponse<ProjectsResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.priority) searchParams.append('priority', params.priority);
    if (params?.manager_id) searchParams.append('manager_id', params.manager_id);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${this.basePath}?${queryString}` : this.basePath;
    
    return apiClient.get<ProjectsResponse>(endpoint);
  }

  // Get project by ID
  async getProjectById(id: string): Promise<ApiResponse<ProjectResponse>> {
    return apiClient.get<ProjectResponse>(`${this.basePath}/${id}`);
  }

  // Create new project
  async createProject(projectData: ProjectPayload): Promise<ApiResponse<{ project: ProjectDisplay }>> {
    return apiClient.post<{ project: ProjectDisplay }>(this.basePath, projectData);
  }

  // Update existing project
  async updateProject(id: string, projectData: Partial<ProjectPayload>): Promise<ApiResponse<{ project: ProjectDisplay }>> {
    return apiClient.put<{ project: ProjectDisplay }>(`${this.basePath}/${id}`, projectData);
  }

  // Delete project
  async deleteProject(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }

  // Get project statistics
  async getProjectStats(): Promise<ApiResponse<{
    stats: any;
    recurring_revenue: { total_mrr: number; count: number };
    overdue_count: number;
  }>> {
    return apiClient.get(`${this.basePath}/stats`);
  }

  // Get project team members
  async getProjectTeam(id: string): Promise<ApiResponse<{ team_members: any[] }>> {
    return apiClient.get(`${this.basePath}/${id}/team`);
  }
}

export const projectApi = new ProjectApiService();
