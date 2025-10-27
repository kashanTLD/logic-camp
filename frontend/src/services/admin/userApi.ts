import { apiClient } from '../api';
import type { ApiResponse } from '../api';
import type { User, UserPayload, UsersResponse, UserResponse, UserStatsResponse } from '../../types/user';

export class UserApiService {
  private basePath = '/admin/users';

  // Get all users with pagination and filters
  async getUsers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    status?: string;
    department?: string;
  }): Promise<ApiResponse<UsersResponse>> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.role) searchParams.append('role', params.role);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.department) searchParams.append('department', params.department);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${this.basePath}?${queryString}` : this.basePath;
    
    return apiClient.get<UsersResponse>(endpoint);
  }

  // Get user by ID
  async getUserById(id: string): Promise<ApiResponse<UserResponse>> {
    return apiClient.get<UserResponse>(`${this.basePath}/${id}`);
  }

  // Create new user
  async createUser(userData: UserPayload): Promise<ApiResponse<{ user: User }>> {
    return apiClient.post<{ user: User }>(this.basePath, userData);
  }

  // Update existing user
  async updateUser(id: string, userData: Partial<UserPayload>): Promise<ApiResponse<{ user: User }>> {
    return apiClient.put<{ user: User }>(`${this.basePath}/${id}`, userData);
  }

  // Delete user
  async deleteUser(id: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.delete<{ message: string }>(`${this.basePath}/${id}`);
  }

  // Get user statistics
  async getUserStats(): Promise<ApiResponse<UserStatsResponse>> {
    return apiClient.get<UserStatsResponse>(`${this.basePath}/stats`);
  }

  // Search users by name or email
  async searchUsers(query: string): Promise<ApiResponse<{ users: User[] }>> {
    return apiClient.get<{ users: User[] }>(`${this.basePath}/search?q=${encodeURIComponent(query)}`);
  }

  // Get users by role
  async getUsersByRole(role: string): Promise<ApiResponse<{ users: User[] }>> {
    return apiClient.get<{ users: User[] }>(`${this.basePath}/role/${role}`);
  }

  // Get users by department
  async getUsersByDepartment(department: string): Promise<ApiResponse<{ users: User[] }>> {
    return apiClient.get<{ users: User[] }>(`${this.basePath}/department/${encodeURIComponent(department)}`);
  }

  // Activate/Deactivate user
  async toggleUserStatus(id: string, isActive: boolean): Promise<ApiResponse<{ user: User }>> {
    return apiClient.put<{ user: User }>(`${this.basePath}/${id}/status`, { is_active: isActive });
  }

  // Change user password
  async changePassword(id: string, newPassword: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.put<{ message: string }>(`${this.basePath}/${id}/password`, { password: newPassword });
  }

  // Bulk operations
  async bulkDeleteUsers(userIds: string[]): Promise<ApiResponse<{ message: string; deleted_count: number }>> {
    return apiClient.post<{ message: string; deleted_count: number }>(`${this.basePath}/bulk-delete`, { user_ids: userIds });
  }

  async bulkUpdateUsers(userIds: string[], updates: Partial<UserPayload>): Promise<ApiResponse<{ message: string; updated_count: number }>> {
    return apiClient.put<{ message: string; updated_count: number }>(`${this.basePath}/bulk-update`, { 
      user_ids: userIds, 
      updates 
    });
  }
}

export const userApi = new UserApiService();
