import React, { useState, useMemo, useEffect } from "react";
import AdminLayout from "../AdminLayout";
import { Search, ChevronDown, RefreshCw } from "lucide-react";
import { userApi } from "../../../services/admin/userApi";
import { projectApi } from "../../../services/admin/projectApi";
import { useInterval } from "../../../hooks/useInterval";
import StatCardSkeleton from "./StatCardSkeleton";
import TableSkeleton from "./TableSkeleton";
import ErrorMessage from "./ErrorMessage";
import LoadingSpinner from "./LoadingSpinner";
import type { User } from "../../../types/user";

interface DashboardStats {
  label: string;
  value: string | number;
  change?: number;
}

const AdminDash: React.FC = () => {
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Data states
  const [stats, setStats] = useState<DashboardStats[]>([]);
  const [employees, setEmployees] = useState<User[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [employeesError, setEmployeesError] = useState<string | null>(null);

  // Filter employees based on search and filters (client-side for better UX)
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch = !searchQuery || 
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (emp.department && emp.department.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (emp.designation && emp.designation.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesRole = roleFilter === "all" || emp.role === roleFilter;
      const matchesStatus = statusFilter === "all" || 
                           (statusFilter === "active" && emp.is_active) ||
                           (statusFilter === "inactive" && !emp.is_active);
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [employees, searchQuery, roleFilter, statusFilter]);

  // Get unique roles for filter dropdown
  const uniqueRoles = useMemo(() => {
    return [...new Set(employees.map(emp => emp.role))];
  }, [employees]);

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      setStatsError(null);
      
      const [usersResponse, projectStatsResponse] = await Promise.all([
        userApi.getUsers({ limit: 1000 }), // Get all users to calculate stats
        projectApi.getProjectStats()
      ]);

      if (usersResponse.success && projectStatsResponse.success) {
        const users = usersResponse.data?.users || [];
        const projectStats = projectStatsResponse.data;

        // Calculate user stats from users list
        const totalUsers = users.length;
        const activeUsers = users.filter(user => user.is_active).length;

        const dashboardStats: DashboardStats[] = [
          { label: 'Total Users', value: totalUsers },
          { label: 'Active Users', value: activeUsers },
          { label: 'Total Projects', value: projectStats?.stats?.total_projects || 0 },
          { label: 'Active Projects', value: projectStats?.stats?.active_projects || 0 },
          { label: 'Completed Projects', value: projectStats?.stats?.completed_projects || 0 },
          { label: 'Monthly Revenue', value: `$${projectStats?.recurring_revenue?.total_mrr || 0}` }
        ];

        setStats(dashboardStats);
      } else {
        setStatsError('Failed to fetch dashboard statistics');
      }
    } catch (error: any) {
      setStatsError(error.message || 'Failed to fetch dashboard statistics');
    } finally {
      setStatsLoading(false);
    }
  };

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      setEmployeesLoading(true);
      setEmployeesError(null);
      
      const response = await userApi.getUsers({ limit: 100 });
      
      if (response.success && response.data) {
        setEmployees(response.data.users);
      } else {
        setEmployeesError(response.message || 'Failed to fetch employees');
      }
    } catch (error: any) {
      setEmployeesError(error.message || 'Failed to fetch employees');
    } finally {
      setEmployeesLoading(false);
    }
  };

  // Handle refresh action
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([fetchStats(), fetchEmployees()]);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchStats();
    fetchEmployees();
  }, []);

  // Auto-refresh every 30 seconds
  useInterval(() => {
    if (!statsLoading && !employeesLoading && !isRefreshing) {
      handleRefresh();
    }
  }, 30000);

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    // Add profile logic here
  };

  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Welcome back, Admin"
      userName="Admin User"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {statsLoading ? (
          // Loading skeletons
          Array.from({ length: 6 }).map((_, index) => (
            <StatCardSkeleton key={index} />
          ))
        ) : statsError ? (
          // Error state
          <div className="col-span-full">
            <ErrorMessage 
              message={statsError} 
              onRetry={fetchStats}
            />
          </div>
        ) : (
          // Actual data
          stats.map((stat, index) => (
            <div
              key={index}
              className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center hover:border-parrot/60 hover:scale-105 transition-transform duration-300 shadow-md"
            >
              <p className="text-sm text-white/70 mb-1">{stat.label}</p>
              <h2 className="text-xl font-semibold text-parrot">{stat.value}</h2>
              {stat.change !== undefined && (
                <p className="text-xs text-white/50 mt-1">
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {/* Checked-in Employees Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-white/90">
            employees ({filteredEmployees.length})
            {employeesLoading && (
              <LoadingSpinner size="sm" className="inline-block ml-2" />
            )}
          </h3>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing || employeesLoading}
            className="flex items-center gap-2 px-3 py-2 bg-parrot/20 hover:bg-parrot/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-parrot text-sm transition-colors"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
        
        {/* Search and Filter Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-gray/30 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            />
          </div>
          
          {/* Role Filter */}
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="appearance-none bg-black/40 border border-gray/30 rounded-xl px-4 py-3 pr-10 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">All Roles</option>
              {uniqueRoles.map((role) => (
                <option key={role} value={role} className="bg-black text-white">
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 pointer-events-none" size={18} />
          </div>
          
          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-black/40 border border-gray/30 rounded-xl px-4 py-3 pr-10 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="active" className="bg-black text-white">Active</option>
              <option value="inactive" className="bg-black text-white">Inactive</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 pointer-events-none" size={18} />
          </div>
        </div>
        {employeesLoading ? (
          <TableSkeleton rows={5} columns={8} />
        ) : employeesError ? (
          <ErrorMessage 
            message={employeesError} 
            onRetry={fetchEmployees}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-white/90 text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray/40 text-white/70">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Department</th>
                  <th className="pb-3">Designation</th>
                  <th className="pb-3">Phone Number</th>
                  <th className="pb-3">Last Updated</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? filteredEmployees.map((emp) => (
                  <tr
                    key={emp._id}
                    className="border-b border-gray/30 hover:bg-gray/20 transition-all"
                  >
                    <td className="py-3 font-medium">{emp.name}</td>
                    <td className="py-3 text-white/80">{emp.email}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-parrot/20 text-parrot">
                        {emp.role}
                      </span>
                    </td>
                    <td className="py-3 text-white/80">{emp.department || '-'}</td>
                    <td className="py-3">{emp.designation || '-'}</td>
                    <td className="py-3 text-white/80">{emp.phone_number || '-'}</td>
                    <td className="py-3 text-parrot font-medium">{new Date(emp.updated_at).toLocaleDateString() || '-'}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        emp.is_active ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                      }`}>
                        {emp.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-white/60">
                      {searchQuery || roleFilter !== "all" || statusFilter !== "all" 
                        ? "No employees found matching your filters" 
                        : "No employees found"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDash;
