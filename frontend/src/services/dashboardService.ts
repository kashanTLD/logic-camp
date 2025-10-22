import { apiClient } from './api';
import type { 
  DashboardOverviewResponse, 
  TeamPerformanceResponse,
  UsersPaginationResponse,
  DashboardStat,
  EmployeeDisplay
} from '../types/dashboard';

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
   * Get users with pagination and filtering
   */
  async getUsers(params?: {
    page?: number;
    limit?: number;
    role?: string;
    status?: string;
    search?: string;
  }): Promise<UsersPaginationResponse> {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.role && params.role !== 'all') searchParams.append('role', params.role);
    if (params?.status && params.status !== 'all') {
      searchParams.append('is_active', params.status === 'active' ? 'true' : 'false');
    }
    if (params?.search) searchParams.append('search', params.search);

    const queryString = searchParams.toString();
    const endpoint = `/admin/users${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<UsersPaginationResponse>(endpoint);
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch users');
    }
    return response.data;
  }

  /**
   * Transform dashboard overview to stats format for UI
   */
  transformOverviewToStats(overview: DashboardOverviewResponse): DashboardStat[] {
    const { overview: data } = overview;
    
    return [
      {
        label: 'total employees',
        value: data.users.total,
        change: data.users.active > 0 ? Math.round((data.users.active / data.users.total) * 100) : 0
      },
      {
        label: 'active projects',
        value: data.projects.active,
        change: data.projects.total > 0 ? Math.round((data.projects.active / data.projects.total) * 100) : 0
      },
      {
        label: 'total leads',
        value: data.leads.total,
        change: data.leads.new
      },
      {
        label: 'qualified leads',
        value: data.leads.new,
        change: data.leads.total > 0 ? Math.round((data.leads.new / data.leads.total) * 100) : 0
      },
      {
        label: 'completed tasks',
        value: data.tasks.completed,
        change: data.tasks.total > 0 ? Math.round((data.tasks.completed / data.tasks.total) * 100) : 0
      },
      {
        label: 'total goals',
        value: data.goals.total
      }
    ];
  }

  /**
   * Transform users to employee display format
   */
  transformUsersToEmployees(users: UsersPaginationResponse): EmployeeDisplay[] {
    return users.users.map(user => ({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      designation: user.designation,
      department: user.department,
      phone_number: user.phone_number,
      is_active: user.is_active,
      last_activity: new Date(user.updated_at).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    }));
  }

  /**
   * Get revenue analytics
   */
  async getRevenueAnalytics() {
    const response = await apiClient.get('/admin/dashboard/revenue');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch revenue analytics');
    }
    return response.data;
  }

  /**
   * Get performance metrics
   */
  async getPerformanceMetrics() {
    const response = await apiClient.get('/admin/dashboard/performance');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch performance metrics');
    }
    return response.data;
  }

  /**
   * Get system health status
   */
  async getSystemHealth() {
    const response = await apiClient.get('/admin/dashboard/health');
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Failed to fetch system health');
    }
    return response.data;
  }
}

export const dashboardService = new DashboardService();
