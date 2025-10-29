import React, { useState, useEffect } from 'react';
import AdminLayout from '../shared/layouts/AdminLayout';
import { getAPIClient } from '../services/api';

// Types based on backend API responses
interface DashboardStats {
  users: { total: number; active: number };
  customers: { total: number; active: number };
  projects: { total: number; active: number };
  tasks: { total: number; completed: number };
}

interface Project {
  _id: string;
  name: string;
  status: 'planning' | 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  customer_id: {
    name: string;
    company_name?: string;
  };
  manager_id: {
    name: string;
  };
  total_amount?: number;
  created_at: string;
  services?: string[];
}

interface DashboardData {
  overview: DashboardStats;
  recent_activity: any[];
}

const AdminDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const apiClient = getAPIClient();
        
        // Fetch dashboard overview and recent projects in parallel
        const [overviewResponse, projectsResponse] = await Promise.all([
          apiClient.get<{ success: boolean; data: DashboardData }>('/admin/dashboard/overview'),
          apiClient.get<{ success: boolean; data: { projects: Project[] } }>('/admin/projects?limit=5')
        ]);

        if (overviewResponse.success) {
          setDashboardData(overviewResponse.data);
        }

        if (projectsResponse.success) {
          setRecentProjects(projectsResponse.data.projects);
        }
      } catch (err) {
        console.error('Dashboard data fetch error:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'in_progress': return 'text-blue-400';
      case 'review': return 'text-yellow-400';
      case 'planning': return 'text-purple-400';
      case 'todo': return 'text-gray-400';
      case 'cancelled': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400';
      case 'high': return 'text-orange-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <AdminLayout
        title="Admin Dashboard"
        subtitle="Loading dashboard data..."
        userInfo={{ name: 'Admin User' }}
      >
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: 'var(--color-aqua)' }}></div>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout
        title="Admin Dashboard"
        subtitle="Error loading dashboard"
        userInfo={{ name: 'Admin User' }}
      >
        <div className="text-center text-red-400 py-8">
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Manage your business operations"
      userInfo={{ name: user?.name || 'Admin User' }}
    >
      <div className="space-y-6">
        {/* Statistics Cards */}
        {dashboardData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Projects */}
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-Poppins">Total Projects</p>
                  <p className="text-2xl font-bold text-white font-Poppins">
                    {dashboardData.overview.projects.total}
                  </p>
                  <p className="text-sm text-green-400 font-Poppins">
                    {dashboardData.overview.projects.active} active
                  </p>
                </div>
                <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(0, 206, 175, 0.2)' }}>
                  <svg className="w-6 h-6" style={{ color: 'var(--color-aqua)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Active Employees */}
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-Poppins">Active Employees</p>
                  <p className="text-2xl font-bold text-white font-Poppins">
                    {dashboardData.overview.users.active}
                  </p>
                  <p className="text-sm text-blue-400 font-Poppins">
                    of {dashboardData.overview.users.total} total
                  </p>
                </div>
                <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)' }}>
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Customers */}
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-Poppins">Total Customers</p>
                  <p className="text-2xl font-bold text-white font-Poppins">
                    {dashboardData.overview.customers.total}
                  </p>
                  <p className="text-sm text-purple-400 font-Poppins">
                    {dashboardData.overview.customers.active} active
                  </p>
                </div>
                <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(147, 51, 234, 0.2)' }}>
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Completed Tasks */}
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm font-Poppins">Completed Tasks</p>
                  <p className="text-2xl font-bold text-white font-Poppins">
                    {dashboardData.overview.tasks.completed}
                  </p>
                  <p className="text-sm text-orange-400 font-Poppins">
                    of {dashboardData.overview.tasks.total} total
                  </p>
                </div>
                <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(249, 115, 22, 0.2)' }}>
                  <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white font-Poppins">Recent Projects</h3>
                <button 
                  onClick={() => window.location.href = '/admin/projects'}
                  className="text-sm px-4 py-2 rounded-lg border transition-colors font-Poppins"
                  style={{ 
                    borderColor: 'var(--color-aqua)', 
                    color: 'var(--color-aqua)',
                    backgroundColor: 'rgba(0, 206, 175, 0.1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 206, 175, 0.2)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 206, 175, 0.1)'}
                >
                  View All
                </button>
              </div>
              
              <div className="space-y-4">
                {recentProjects.length > 0 ? recentProjects.map((project) => (
                  <div key={project._id} className="border border-grey/20 rounded-lg p-4 hover:border-grey/40 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-white font-Poppins">{project.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(project.priority)} bg-black/20`}>
                          {project.priority}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)} bg-black/20`}>
                          {project.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <div>
                        <p className="font-Poppins">
                          Customer: {project.customer_id.company_name || project.customer_id.name}
                        </p>
                        <p className="font-Poppins">Manager: {project.manager_id.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-Poppins">{formatCurrency(project.total_amount)}</p>
                        <p className="font-Poppins">{new Date(project.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <p className="text-white/70 text-center py-8 font-Poppins">No recent projects found</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-black/40 backdrop-blur-sm border border-grey/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-6 font-Poppins">Quick Actions</h3>
              
              <div className="space-y-3">
                <button 
                  onClick={() => window.location.href = '/admin/projects/create'}
                  className="w-full flex items-center space-x-3 p-4 rounded-lg border border-grey/30 hover:border-grey/50 transition-colors text-left"
                >
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0, 206, 175, 0.2)' }}>
                    <svg className="w-5 h-5" style={{ color: 'var(--color-aqua)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white font-Poppins">Create Project</p>
                    <p className="text-sm text-white/70 font-Poppins">Start a new project</p>
                  </div>
                </button>

                <button 
                  onClick={() => window.location.href = '/admin/employees/add'}
                  className="w-full flex items-center space-x-3 p-4 rounded-lg border border-grey/30 hover:border-grey/50 transition-colors text-left"
                >
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)' }}>
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white font-Poppins">Add Employee</p>
                    <p className="text-sm text-white/70 font-Poppins">Manage team members</p>
                  </div>
                </button>

                <button 
                  onClick={() => window.location.href = '/admin/customers'}
                  className="w-full flex items-center space-x-3 p-4 rounded-lg border border-grey/30 hover:border-grey/50 transition-colors text-left"
                >
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(147, 51, 234, 0.2)' }}>
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white font-Poppins">View Customers</p>
                    <p className="text-sm text-white/70 font-Poppins">Manage customer database</p>
                  </div>
                </button>

                <button 
                  onClick={() => window.location.href = '/admin/stats'}
                  className="w-full flex items-center space-x-3 p-4 rounded-lg border border-grey/30 hover:border-grey/50 transition-colors text-left"
                >
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(249, 115, 22, 0.2)' }}>
                    <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white font-Poppins">View Analytics</p>
                    <p className="text-sm text-white/70 font-Poppins">Business insights</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
