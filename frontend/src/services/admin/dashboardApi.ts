import { apiClient } from '../api';
import type { 
  DashboardOverviewResponse, 
  TeamPerformanceResponse,
  UsersPaginationResponse,
  DashboardStat
} from '../../types/dashboard';

class DashboardService {
  /**
   * Get dashboard overview statistics
   */
  async getDashboardOverview(): Promise<DashboardOverviewResponse> {
    const response = await apiClient.get<DashboardOverviewResponse>('/admin/dashboard/overview');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch dashboard overview');
    }
    return response.data;
  }

  /**
   * Get team performance metrics
   */
  async getTeamPerformance(): Promise<TeamPerformanceResponse> {
    const response = await apiClient.get<TeamPerformanceResponse>('/admin/dashboard/team');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch team performance');
    }
    return response.data;
  }

  /**
   * Get users with pagination and filters
   */
  async getUsers(params?: {
    page?: number;
    limit?: number;
    role?: string;
    search?: string;
  }): Promise<UsersPaginationResponse> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.role) searchParams.append('role', params.role);
    if (params?.search) searchParams.append('search', params.search);

    const queryString = searchParams.toString();
    const endpoint = queryString ? `/admin/users?${queryString}` : '/admin/users';
    
    const response = await apiClient.get<UsersPaginationResponse>(endpoint);
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch users');
    }
    return response.data;
  }

  /**
   * Get recent activities
   */
  async getRecentActivities(limit: number = 10): Promise<any[]> {
    const response = await apiClient.get<{ activities: any[] }>(`/admin/dashboard/activities?limit=${limit}`);
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch recent activities');
    }
    return response.data.activities || [];
  }

  /**
   * Get project status distribution
   */
  async getProjectStatusDistribution(): Promise<DashboardStat[]> {
    const response = await apiClient.get<{ stats: DashboardStat[] }>('/admin/dashboard/project-status');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch project status distribution');
    }
    return response.data.stats;
  }

  /**
   * Get revenue analytics
   */
  async getRevenueAnalytics(period: 'week' | 'month' | 'quarter' = 'month'): Promise<any> {
    const response = await apiClient.get(`/admin/dashboard/revenue?period=${period}`);
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch revenue analytics');
    }
    return response.data;
  }
}

export const dashboardApi = new DashboardService();
