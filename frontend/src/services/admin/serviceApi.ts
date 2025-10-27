import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { ProjectService, ProjectServicePayload, ProjectServicesResponse, ServiceStatsResponse } from '../../types/service';

export class ServiceApiService {
  private basePath = '/admin/services';

  // Get services for a specific project
  async getProjectServices(projectId: string): Promise<ApiResponse<ProjectServicesResponse>> {
    return apiClient.get<ProjectServicesResponse>(`${this.basePath}/project/${projectId}`);
  }

  // Create a new project service
  async createProjectService(serviceData: ProjectServicePayload): Promise<ApiResponse<{ service: ProjectService }>> {
    return apiClient.post<{ service: ProjectService }>(this.basePath, serviceData);
  }

  // Update existing project service
  async updateProjectService(id: string, serviceData: Partial<ProjectServicePayload>): Promise<ApiResponse<{ service: ProjectService }>> {
    return apiClient.put<{ service: ProjectService }>(`${this.basePath}/${id}`, serviceData);
  }

  // Delete project service
  async deleteProjectService(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }

  // Get all active services from catalog
  async getAllServices(): Promise<ApiResponse<ProjectService[]>> {
    return apiClient.get<ProjectService[]>(this.basePath);
  }

  // Get service usage statistics (most popular services)
  async getServiceStats(): Promise<ApiResponse<ServiceStatsResponse[]>> {
    return apiClient.get<ServiceStatsResponse[]>(`${this.basePath}/stats`);
  }

  // Search services by name
  async searchServices(serviceName: string): Promise<ApiResponse<ProjectServicesResponse>> {
    return apiClient.get<ProjectServicesResponse>(`${this.basePath}/search?name=${encodeURIComponent(serviceName)}`);
  }
}

export const serviceApi = new ServiceApiService();
