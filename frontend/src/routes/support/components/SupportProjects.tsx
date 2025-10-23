import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SupportLayout from "../SupportLayout";
import { Search, Filter, Edit, Plus } from "lucide-react";

// Mock data for support projects
const mockSupportProjects = [
  {
    id: 1,
    name: "E-commerce Platform",
    businessName: "ABC Corp",
    services: ["Web Development", "UI/UX Design"],
    goals: ["Increase Sales", "User Experience"],
    status: "active"
  },
  {
    id: 2,
    name: "Mobile App Development", 
    businessName: "XYZ Ltd",
    services: ["Mobile Development", "API Integration"],
    goals: ["Market Expansion", "Customer Engagement"],
    status: "in_progress"
  },
  {
    id: 3,
    name: "Website Redesign",
    businessName: "Tech Solutions",
    services: ["Web Design", "SEO Optimization"],
    goals: ["Brand Refresh", "Performance"],
    status: "completed"
  },
  {
    id: 4,
    name: "CRM Integration",
    businessName: "StartupCo",
    services: ["System Integration", "Data Migration"],
    goals: ["Process Automation", "Efficiency"],
    status: "planning"
  },
  {
    id: 5,
    name: "Cloud Migration",
    businessName: "Enterprise Corp",
    services: ["Cloud Solutions", "DevOps"],
    goals: ["Scalability", "Cost Reduction"],
    status: "active"
  }
];

const SupportProjects: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");

  // Filter projects based on search and status
  const filteredProjects = mockSupportProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.services.some(service => service.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = !statusFilter || project.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green/20 text-green border border-green/40';
      case 'in_progress': return 'bg-pink/20 text-pink border border-pink/40';
      case 'completed': return 'bg-cream/20 text-cream border border-cream/40';
      case 'planning': return 'bg-black/20 text-cream border border-black/40';
      default: return 'bg-black/20 text-cream border border-black/40';
    }
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  const handleEdit = (projectId: number) => {
    navigate(`/support/projects/edit/${projectId}`);
  };

  const handleCreateProject = () => {
    navigate('/support/projects/create');
  };

  return (
    <SupportLayout
      title="My Projects"
      subtitle="Manage and track your assigned projects"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="space-y-6">
        {/* Search and Filter Section */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={18} />
            <input
              type="text"
              placeholder="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-green/30 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg pl-10 pr-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-green focus:outline-none transition-all"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="bg-black/40 border border-green/30 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg px-6 py-3 text-cream hover:bg-green/20 transition-colors flex items-center gap-2"
          >
            <Filter size={16} />
            filter
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4">
            <div className="flex items-center gap-4">
              <label className="text-cream/90 text-sm font-medium">Status:</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-black/40 border border-green/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-green focus:outline-none"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="planning">Planning</option>
              </select>
            </div>
          </div>
        )}

        {/* Projects Table */}
        <div className="bg-linear-to-br from-black/80 via-green/40 to-black/80 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl backdrop-blur-md overflow-hidden">
          {/* Table Header */}
          <div className="p-6 border-b border-green/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-pink">projects</h3>
              <button 
                onClick={handleCreateProject}
                className="bg-green/20 text-cream border border-green/40 px-4 py-2 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg text-sm hover:bg-green/30 transition-colors flex items-center gap-2"
              >
                <Plus size={16} />
                Add Project
              </button>
            </div>
          </div>

          {/* Table Header Row */}
          <div className="bg-green/20 border-b border-green/30">
            <div className="grid grid-cols-7 gap-4 p-4">
              <div className="text-cream/90 font-medium text-sm">no</div>
              <div className="text-cream/90 font-medium text-sm">name</div>
              <div className="text-cream/90 font-medium text-sm">business name</div>
              <div className="text-cream/90 font-medium text-sm">services</div>
              <div className="text-cream/90 font-medium text-sm">goals</div>
              <div className="text-cream/90 font-medium text-sm">status</div>
              <div className="text-cream/90 font-medium text-sm">edit</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-green/20">
            {filteredProjects.length > 0 ? filteredProjects.map((project) => (
              <div key={project.id} className="grid grid-cols-7 gap-4 p-4 hover:bg-green/10 transition-all duration-200">
                <div className="text-cream/90 font-medium">{project.id}</div>
                <div className="text-cream font-medium">{project.name}</div>
                <div className="text-cream/80">{project.businessName}</div>
                <div className="text-cream/70 text-sm">
                  {project.services.slice(0, 2).join(', ')}
                  {project.services.length > 2 && ` +${project.services.length - 2}`}
                </div>
                <div className="text-cream/70 text-sm">
                  {project.goals.slice(0, 2).join(', ')}
                  {project.goals.length > 2 && ` +${project.goals.length - 2}`}
                </div>
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('_', ' ')}
                  </span>
                </div>
                <div>
                  <button
                    onClick={() => handleEdit(project.id)}
                    className="bg-green/20 hover:bg-green/30 text-cream border border-green/40 hover:border-green/60 px-3 py-1 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md text-xs font-medium transition-all duration-200 flex items-center gap-1"
                  >
                    <Edit size={12} />
                    Edit
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-cream/60">
                No projects found matching your search criteria
              </div>
            )}
          </div>
        </div>
      </div>
    </SupportLayout>
  );
};

export default SupportProjects;
