import React, { useState } from "react";
import SupportLayout from "../SupportLayout";
import { Search, Filter, Target, Calendar, DollarSign, CheckCircle, Clock } from "lucide-react";

// Goal interface based on models
interface Goal {
  _id: string;
  title: string;
  description: string;
  project_id: string;
  project_name: string;
  customer_name: string;
  expected_revenue: number;
  project_amount: number;
  completed: boolean;
  support_employee_id: string;
  support_employee_name: string;
  deadline: Date;
  created_at: Date;
  updated_at: Date;
}

// Mock goals data for support employee
const mockSupportGoals: Goal[] = [
  {
    _id: "goal1",
    title: "Complete Frontend Development",
    description: "Develop responsive React components with modern UI/UX design patterns and ensure cross-browser compatibility",
    project_id: "proj1",
    project_name: "E-commerce Platform",
    customer_name: "ABC Corporation",
    expected_revenue: 15000,
    project_amount: 12000,
    completed: true,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2024-11-15"),
    created_at: new Date("2024-10-01"),
    updated_at: new Date("2024-10-20")
  },
  {
    _id: "goal2",
    title: "API Integration & Testing",
    description: "Integrate payment gateway APIs and implement comprehensive testing suite for all endpoints",
    project_id: "proj1",
    project_name: "E-commerce Platform",
    customer_name: "ABC Corporation",
    expected_revenue: 8000,
    project_amount: 7500,
    completed: false,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2024-12-01"),
    created_at: new Date("2024-10-05"),
    updated_at: new Date("2024-10-22")
  },
  {
    _id: "goal3",
    title: "Mobile App Development",
    description: "Create native mobile application with offline capabilities and push notification system",
    project_id: "proj2",
    project_name: "Mobile App Development",
    customer_name: "XYZ Tech Solutions",
    expected_revenue: 20000,
    project_amount: 18000,
    completed: false,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2024-12-15"),
    created_at: new Date("2024-09-15"),
    updated_at: new Date("2024-10-18")
  },
  {
    _id: "goal4",
    title: "Database Optimization",
    description: "Optimize database queries and implement caching strategies for improved performance",
    project_id: "proj3",
    project_name: "Website Redesign",
    customer_name: "Tech Solutions Inc",
    expected_revenue: 5000,
    project_amount: 4500,
    completed: true,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2024-10-30"),
    created_at: new Date("2024-09-20"),
    updated_at: new Date("2024-10-25")
  },
  {
    _id: "goal5",
    title: "Security Implementation",
    description: "Implement advanced security measures including encryption, authentication, and authorization systems",
    project_id: "proj4",
    project_name: "CRM Integration",
    customer_name: "StartupCo",
    expected_revenue: 12000,
    project_amount: 11000,
    completed: false,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2024-11-30"),
    created_at: new Date("2024-10-10"),
    updated_at: new Date("2024-10-20")
  },
  {
    _id: "goal6",
    title: "Cloud Migration Setup",
    description: "Migrate existing infrastructure to cloud platform with scalability and reliability improvements",
    project_id: "proj5",
    project_name: "Cloud Migration",
    customer_name: "Enterprise Corp",
    expected_revenue: 25000,
    project_amount: 22000,
    completed: false,
    support_employee_id: "sup001",
    support_employee_name: "Support Manager",
    deadline: new Date("2025-01-15"),
    created_at: new Date("2024-10-01"),
    updated_at: new Date("2024-10-21")
  }
];

const SupportGoals: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Filter goals based on search and filters
  const filteredGoals = mockSupportGoals.filter(goal => {
    const matchesSearch = goal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         goal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         goal.project_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         goal.customer_name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || 
                         (statusFilter === 'completed' && goal.completed) ||
                         (statusFilter === 'in_progress' && !goal.completed);
    
    const matchesProject = !projectFilter || goal.project_name.toLowerCase().includes(projectFilter.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesProject;
  });

  // Calculate statistics
  const stats = {
    totalGoals: mockSupportGoals.length,
    completedGoals: mockSupportGoals.filter(goal => goal.completed).length,
    inProgressGoals: mockSupportGoals.filter(goal => !goal.completed).length,
    totalRevenue: mockSupportGoals.reduce((sum, goal) => sum + goal.expected_revenue, 0),
    completedRevenue: mockSupportGoals.filter(goal => goal.completed).reduce((sum, goal) => sum + goal.expected_revenue, 0)
  };

  // Get unique projects for filter
  const uniqueProjects = [...new Set(mockSupportGoals.map(goal => goal.project_name))];

  // Get status color
  const getStatusColor = (completed: boolean) => {
    return completed 
      ? 'bg-pink/20 text-pink border border-pink/40'
      : 'bg-pink/20 text-pink border border-pink/40';
  };

  // Get priority based on deadline
  const getPriorityColor = (deadline: Date) => {
    const daysUntilDeadline = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    if (daysUntilDeadline < 7) return 'text-red-400';
    if (daysUntilDeadline < 30) return 'text-orange-400';
    return 'text-pink';
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <SupportLayout
      title="Goals"
      subtitle="Track and manage your project goals"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-pink mb-2">My Goals</h2>
            <p className="text-cream/70">Track progress on all your assigned project goals</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4 text-center">
            <Target className="w-6 h-6 text-pink mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-pink">{stats.totalGoals}</h3>
            <p className="text-cream/70 text-sm">Total Goals</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4 text-center">
            <CheckCircle className="w-6 h-6 text-pink mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-pink">{stats.completedGoals}</h3>
            <p className="text-cream/70 text-sm">Completed</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4 text-center">
            <Clock className="w-6 h-6 text-pink mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-pink">{stats.inProgressGoals}</h3>
            <p className="text-cream/70 text-sm">In Progress</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4 text-center">
            <DollarSign className="w-6 h-6 text-pink mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-pink">${stats.totalRevenue.toLocaleString()}</h3>
            <p className="text-cream/70 text-sm">Total Revenue</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4 text-center">
            <DollarSign className="w-6 h-6 text-pink mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-pink">${stats.completedRevenue.toLocaleString()}</h3>
            <p className="text-cream/70 text-sm">Completed Revenue</p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={18} />
            <input
              type="text"
              placeholder="Search goals, projects, or customers..."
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
            Filters
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-cream/90 text-sm font-medium mb-2 block">Status:</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full bg-black/40 border border-green/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-green focus:outline-none"
                >
                  <option value="">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="in_progress">In Progress</option>
                </select>
              </div>
              <div>
                <label className="text-cream/90 text-sm font-medium mb-2 block">Project:</label>
                <select
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                  className="w-full bg-black/40 border border-green/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-green focus:outline-none"
                >
                  <option value="">All Projects</option>
                  {uniqueProjects.map(project => (
                    <option key={project} value={project}>{project}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setStatusFilter('');
                    setProjectFilter('');
                    setSearchQuery('');
                  }}
                  className="bg-pink/20 text-pink border border-pink/40 px-4 py-2 rounded-lg text-sm hover:bg-pink/30 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Goals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredGoals.length > 0 ? filteredGoals.map((goal) => (
            <div key={goal._id} className="bg-linear-to-br from-black/80 via-green/40 to-black/80 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-6 backdrop-blur-md hover:border-green/40 transition-all duration-200">
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-pink mb-1">{goal.title}</h3>
                  <p className="text-cream/80 text-sm">{goal.project_name} • {goal.customer_name}</p>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(goal.completed)}`}>
                  {goal.completed ? 'Completed' : 'In Progress'}
                </span>
              </div>

              {/* Goal Description */}
              <p className="text-cream/70 text-sm mb-4 leading-relaxed">{goal.description}</p>

              {/* Goal Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-black/40 rounded-lg p-3">
                  <p className="text-cream/60 text-xs mb-1">Expected Revenue</p>
                  <p className="text-pink font-semibold">${goal.expected_revenue.toLocaleString()}</p>
                </div>
                <div className="bg-black/40 rounded-lg p-3">
                  <p className="text-cream/60 text-xs mb-1">Project Amount</p>
                  <p className="text-pink font-semibold">${goal.project_amount.toLocaleString()}</p>
                </div>
              </div>

              {/* Goal Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-green/20">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-cream/60" />
                  <span className={`text-xs ${getPriorityColor(goal.deadline)}`}>
                    Due: {goal.deadline.toLocaleDateString()}
                  </span>
                </div>
                <div className="text-cream/60 text-xs">
                  Created: {goal.created_at.toLocaleDateString()}
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center py-12">
              <Target className="w-12 h-12 text-cream/40 mx-auto mb-4" />
              <h3 className="text-cream/70 text-lg mb-2">No Goals Found</h3>
              <p className="text-cream/50 text-sm">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </SupportLayout>
  );
};

export default SupportGoals;
