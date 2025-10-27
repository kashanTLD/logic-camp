import { useState, useEffect, useCallback } from 'react';
import { dashboardApi } from '../services/admin/dashboardApi';
import type { 
  DashboardOverviewResponse, 
  TeamPerformanceResponse,
  UsersPaginationResponse,
  DashboardStat,
  EmployeeDisplay
} from '../types/dashboard';

interface UseDashboardOverviewResult {
  data: DashboardOverviewResponse | null;
  stats: DashboardStat[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useDashboardOverview = (): UseDashboardOverviewResult => {
  const [data, setData] = useState<DashboardOverviewResponse | null>(null);
  const [stats, setStats] = useState<DashboardStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const overview = await dashboardApi.getDashboardOverview();
      
      // Transform overview data to stats format
      const transformedStats: DashboardStat[] = [
        {
          label: 'Total Users',
          value: overview.overview.users.total,
          change: undefined
        },
        {
          label: 'Active Users',
          value: overview.overview.users.active,
          change: undefined
        },
        {
          label: 'Total Customers',
          value: overview.overview.customers.total,
          change: undefined
        },
        {
          label: 'Active Projects',
          value: overview.overview.projects.active,
          change: undefined
        },
        {
          label: 'Total Tasks',
          value: overview.overview.tasks.total,
          change: undefined
        },
        {
          label: 'Completed Tasks',
          value: overview.overview.tasks.completed,
          change: undefined
        }
      ];
      
      setData(overview);
      setStats(transformedStats);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch dashboard overview');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    stats,
    loading,
    error,
    refetch: fetchData
  };
};

interface UseTeamPerformanceResult {
  data: TeamPerformanceResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useTeamPerformance = (): UseTeamPerformanceResult => {
  const [data, setData] = useState<TeamPerformanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const teamData = await dashboardApi.getTeamPerformance();
      setData(teamData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch team performance');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
};

interface UseEmployeesParams {
  page?: number;
  limit?: number;
  role?: string;
  status?: string;
  search?: string;
}

interface UseEmployeesResult {
  data: UsersPaginationResponse | null;
  employees: EmployeeDisplay[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useEmployees = (params: UseEmployeesParams = {}): UseEmployeesResult => {
  const [data, setData] = useState<UsersPaginationResponse | null>(null);
  const [employees, setEmployees] = useState<EmployeeDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const usersData = await dashboardApi.getUsers({
        page: params.page || 1,
        limit: params.limit || 50,
        role: params.role,
        search: params.search
      });
      
      // TODO: Add transformUsersToEmployees method to dashboardApi
      const transformedEmployees: EmployeeDisplay[] = [];
      
      setData(usersData);
      setEmployees(transformedEmployees);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, [params.page, params.limit, params.role, params.status, params.search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    employees,
    loading,
    error,
    refetch: fetchData
  };
};

// Combined hook for dashboard data
interface UseDashboardDataResult {
  overview: UseDashboardOverviewResult;
  employees: UseEmployeesResult;
  teamPerformance: UseTeamPerformanceResult;
  refetchAll: () => Promise<void>;
}

export const useDashboardData = (employeeParams: UseEmployeesParams = {}): UseDashboardDataResult => {
  const overview = useDashboardOverview();
  const employees = useEmployees(employeeParams);
  const teamPerformance = useTeamPerformance();

  const refetchAll = useCallback(async () => {
    await Promise.all([
      overview.refetch(),
      employees.refetch(),
      teamPerformance.refetch()
    ]);
  }, [overview.refetch, employees.refetch, teamPerformance.refetch]);

  return {
    overview,
    employees,
    teamPerformance,
    refetchAll
  };
};
