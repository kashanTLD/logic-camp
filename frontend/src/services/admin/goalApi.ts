import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { GoalDisplay, GoalPayload, GoalsResponse, GoalResponse } from '../../types/goal';

export class GoalApiService {
  private basePath = '/admin/goals';

  // Get all goals with pagination and filters
  async getGoals(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    project_id?: string;
  }): Promise<ApiResponse<GoalsResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.project_id) searchParams.append('project_id', params.project_id);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${this.basePath}?${queryString}` : this.basePath;
    
    return apiClient.get<GoalsResponse>(endpoint);
  }

  // Get goal by ID
  async getGoalById(id: string): Promise<ApiResponse<GoalResponse>> {
    return apiClient.get<GoalResponse>(`${this.basePath}/${id}`);
  }

  // Create new goal
  async createGoal(goalData: GoalPayload): Promise<ApiResponse<{ goal: GoalDisplay }>> {
    return apiClient.post<{ goal: GoalDisplay }>(this.basePath, goalData);
  }

  // Update existing goal
  async updateGoal(id: string, goalData: Partial<GoalPayload>): Promise<ApiResponse<{ goal: GoalDisplay }>> {
    return apiClient.put<{ goal: GoalDisplay }>(`${this.basePath}/${id}`, goalData);
  }

  // Delete goal
  async deleteGoal(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }
}

export const goalApi = new GoalApiService();
