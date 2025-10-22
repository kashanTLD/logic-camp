import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../AdminLayout";
import type { ProjectDisplay } from "../../../types/project";
import { projectApi } from "../../../services/projectApi";
import LoadingSpinner from "./LoadingSpinner";
import TableSkeleton from "./TableSkeleton";

// Extended interface for display purposes
interface ProjectDisplayData extends ProjectDisplay {
  status_color: string;
  service_names?: string[];
  progress?: number;
  customer_id?: string;
  manager_id?: string;
  support_id?: string;
}


const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectDisplayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    try {
      setDeleteLoading(id);
      await projectApi.deleteProject(id);
      setProjects(projects.filter((project) => project._id !== id));
    } catch (error: any) {
      console.error('Error deleting project:', error);
      alert(error.message || 'Failed to delete project');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/admin/projects/edit/${id}`);
  };

  const handleCreateProject = () => {
    navigate('/admin/projects/create');
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    // Add profile logic here
  };

  // Helper function to get status display label
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'planning': return 'Planning';
      case 'in_progress': return 'In Progress';
      case 'review': return 'Review';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      case 'on_hold': return 'On Hold';
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  // Helper function to get priority display info
  const getPriorityInfo = (priority: ProjectDisplayData['priority']) => {
    switch (priority) {
      case 'low':
        return { color: 'bg-green-500/20 text-green-300', label: 'Low' };
      case 'medium':
        return { color: 'bg-yellow-500/20 text-yellow-300', label: 'Medium' };
      case 'high':
        return { color: 'bg-orange-500/20 text-orange-300', label: 'High' };
      case 'critical':
        return { color: 'bg-red-500/20 text-red-300', label: 'Critical' };
      default:
        return { color: 'bg-gray-500/20 text-gray-300', label: priority };
    }
  };

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
      case 'todo': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'in_progress': return 'bg-parrot/20 text-parrot border border-parrot/30';
      case 'review': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'completed': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  // Fetch projects from API
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await projectApi.getProjects({
        page: currentPage,
        limit: 20,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
        priority: priorityFilter || undefined
      });

      if (response.success && response.data) {
        // Transform the API data to match our display interface
        const transformedProjects = response.data.projects.map((project: any) => ({
          ...project,
          status_name: project.status,
          status_color: getStatusColor(project.status),
          customer_name: project.customer_id?.name || project.customer_id?.company_name || `Client ${project.customer_id}`,
          manager_name: project.manager_id?.name || `Manager ${project.manager_id}`,
          support_name: project.support_id?.name || `Support ${project.support_id}`,
          service_names: project.services || [],
          progress: Math.floor(Math.random() * 100) // TODO: Calculate actual progress from tasks
        }));
        
        setProjects(transformedProjects);
        setTotalPages(response.data.pagination.pages);
      }
    } catch (error: any) {
      console.error('Error fetching projects:', error);
      setError(error.message || 'Failed to fetch projects');
      // Set empty array on error
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProjects();
  };

  // Handle filter changes
  const handleFilterChange = () => {
    setCurrentPage(1);
    fetchProjects();
  };

  // Load projects on component mount and when dependencies change
  useEffect(() => {
    fetchProjects();
  }, [currentPage]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm !== '') {
        handleFilterChange();
      }
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    handleFilterChange();
  }, [statusFilter, priorityFilter]);

  return (
    <AdminLayout
      title="Projects Management"
      subtitle="Manage and track all your projects"
      userName="Admin"
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Page Title and Create Button */}
      <div className="mb-5 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-parrot tracking-wide mb-2">All Projects</h1>
          {error && (
            <p className="text-red-400 text-sm">⚠️ {error}</p>
          )}
        </div>
        <button
          onClick={handleCreateProject}
          className="bg-parrot hover:bg-parrot/80 text-black font-medium px-6 py-3 rounded-xl transition-all duration-200 flex items-center gap-2"
        >
          <span className="text-lg">+</span>
          Create Project
        </button>
      </div>

      {/* Search and Filter Section */}
      <form onSubmit={handleSearch} className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search projects by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
        >
          <option value="">All Status</option>
          <option value="planning">Planning</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="review">Review</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        <button
          type="submit"
          className="bg-parrot/20 hover:bg-parrot/30 text-parrot border border-parrot/40 hover:border-parrot/60 px-6 py-3 rounded-xl font-medium transition-all duration-200"
        >
          Search
        </button>
      </form>

      {/* Projects Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-9 gap-4 p-4 border-b border-gray/30 bg-gray/20">
          <div className="text-white/90 font-medium text-sm">Project</div>
          <div className="text-white/90 font-medium text-sm">Client Name</div>
          <div className="text-white/90 font-medium text-sm">Manager</div>
          <div className="text-white/90 font-medium text-sm">Sale Price</div>
          <div className="text-white/90 font-medium text-sm">Status</div>
          <div className="text-white/90 font-medium text-sm">Priority</div>
          <div className="text-white/90 font-medium text-sm">Progress</div>
          <div className="text-white/90 font-medium text-sm">Services</div>
          <div className="text-white/90 font-medium text-sm">Actions</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray/20">
          {loading ? (
            <div className="p-8">
              <TableSkeleton rows={5} columns={9} />
            </div>
          ) : projects.length === 0 ? (
            <div className="p-8 text-center text-white/60">
              <p className="text-lg mb-2">No projects found</p>
              <p className="text-sm">Try adjusting your search criteria or create a new project</p>
            </div>
          ) : (
            projects.map((project) => {
              const priorityInfo = getPriorityInfo(project.priority);
              
              return (
                <div 
                  key={project._id} 
                  className="grid grid-cols-9 gap-4 p-4 hover:bg-gray/10 transition-all duration-200"
                >
                  <div className="text-white/90 font-medium">{project.name}</div>
                  <div className="text-white/70">{project.customer_name || (project.customer_id ? `Client ${project.customer_id}` : 'N/A')}</div>
                  <div className="text-white/70">{project.manager_name || (project.manager_id ? `Manager ${project.manager_id}` : 'N/A')}</div>
                  <div className="text-parrot font-medium">
                    ${project.sale_price?.toLocaleString() || project.total_amount?.toLocaleString() || '0'}
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${project.status_color}`}>
                      {getStatusLabel(project.status_name || project.status)}
                    </span>
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${priorityInfo.color}`}>
                      {priorityInfo.label}
                    </span>
                  </div>
                  <div className="text-white/70">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-gray/30 rounded-full h-2">
                        <div 
                          className="bg-parrot h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${project.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-xs">{project.progress || 0}%</span>
                    </div>
                  </div>
                  <div className="text-white/70 text-xs">
                    {project.service_names?.slice(0, 2).join(', ') || project.services?.slice(0, 2).join(', ') || 'N/A'}
                    {((project.service_names?.length || project.services?.length) || 0) > 2 && ` +${((project.service_names?.length || project.services?.length) || 0) - 2}`}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleEdit(project._id)}
                      className="bg-parrot/20 hover:bg-parrot/30 text-parrot border border-parrot/40 hover:border-parrot/60 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project._id)}
                      disabled={deleteLoading === project._id}
                      className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 hover:border-red-500/60 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                    >
                      {deleteLoading === project._id ? (
                        <>
                          <LoadingSpinner size="sm" />
                          Deleting...
                        </>
                      ) : (
                        'Delete'
                      )}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Pagination */}
      {!loading && projects.length > 0 && totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="bg-black/40 border border-gray/30 text-white px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray/20 transition-all"
          >
            Previous
          </button>
          <span className="text-white/70">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="bg-black/40 border border-gray/30 text-white px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray/20 transition-all"
          >
            Next
          </button>
        </div>
      )}
    </AdminLayout>
  );
};

export default Projects;
