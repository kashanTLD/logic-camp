import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import TechEmployeeLayout from '../TechEmployeeLayout';

const TechEmployeeDash: React.FC = () => {
  // Dropdown states
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);
  const [showGoalDropdown, setShowGoalDropdown] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  // Mock data for dashboard
  const dashboardStats = [
    { label: 'My projects', value: 'Projects 10', color: 'bg-pink/20 text-pink border-pink/30' },
    { label: 'My goals', value: 'todo, 3 in progress', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { label: 'My tasks', value: 'todo, 3 in progress', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { label: 'Completed', value: 'Tasks finished', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' }
  ];

  // Mock projects data
  const availableProjects = [
    { id: '1', name: 'E-commerce Website Development', status: 'in_progress' },
    { id: '2', name: 'Mobile App Development', status: 'planning' },
    { id: '3', name: 'Database Migration Project', status: 'review' },
    { id: '4', name: 'API Integration System', status: 'completed' },
    { id: '5', name: 'UI/UX Redesign Project', status: 'todo' }
  ];

  // Mock goals data
  const availableGoals = [
    { id: '1', name: 'Frontend Development', project: 'E-commerce Website', status: 'in_progress' },
    { id: '2', name: 'Backend API Development', project: 'E-commerce Website', status: 'todo' },
    { id: '3', name: 'Database Schema Design', project: 'Database Migration', status: 'completed' },
    { id: '4', name: 'User Authentication System', project: 'Mobile App', status: 'in_progress' },
    { id: '5', name: 'Payment Integration', project: 'E-commerce Website', status: 'review' }
  ];

  // Mock tasks data
  const allTasks = [
    // E-commerce Website Development tasks
    { id: '1', title: 'User Authentication System', status: 'todo', project: 'E-commerce Website Development', goal: 'Frontend Development', priority: 'high' },
    { id: '2', title: 'Product Catalog UI', status: 'in_progress', project: 'E-commerce Website Development', goal: 'Frontend Development', priority: 'medium' },
    { id: '3', title: 'Shopping Cart Component', status: 'todo', project: 'E-commerce Website Development', goal: 'Frontend Development', priority: 'high' },
    { id: '4', title: 'Payment Gateway Integration', status: 'review', project: 'E-commerce Website Development', goal: 'Payment Integration', priority: 'critical' },
    { id: '5', title: 'Order Management API', status: 'in_progress', project: 'E-commerce Website Development', goal: 'Backend API Development', priority: 'high' },
    
    // Mobile App Development tasks
    { id: '6', title: 'Login Screen Design', status: 'done', project: 'Mobile App Development', goal: 'User Authentication System', priority: 'medium' },
    { id: '7', title: 'Push Notifications', status: 'todo', project: 'Mobile App Development', goal: 'User Authentication System', priority: 'low' },
    { id: '8', title: 'Profile Management', status: 'in_progress', project: 'Mobile App Development', goal: 'User Authentication System', priority: 'medium' },
    
    // Database Migration Project tasks
    { id: '9', title: 'Schema Design', status: 'done', project: 'Database Migration Project', goal: 'Database Schema Design', priority: 'high' },
    { id: '10', title: 'Data Migration Scripts', status: 'in_progress', project: 'Database Migration Project', goal: 'Database Schema Design', priority: 'critical' },
    { id: '11', title: 'Performance Testing', status: 'todo', project: 'Database Migration Project', goal: 'Database Schema Design', priority: 'medium' },
    
    // API Integration System tasks
    { id: '12', title: 'REST API Endpoints', status: 'done', project: 'API Integration System', goal: 'Backend API Development', priority: 'high' },
    { id: '13', title: 'API Documentation', status: 'review', project: 'API Integration System', goal: 'Backend API Development', priority: 'low' },
    
    // UI/UX Redesign Project tasks
    { id: '14', title: 'Wireframe Creation', status: 'todo', project: 'UI/UX Redesign Project', goal: 'Frontend Development', priority: 'medium' },
    { id: '15', title: 'Design System', status: 'todo', project: 'UI/UX Redesign Project', goal: 'Frontend Development', priority: 'high' }
  ];

  // Filter tasks based on selected project and goal
  const getFilteredTasks = () => {
    let filtered = allTasks;
    
    if (selectedProject) {
      filtered = filtered.filter(task => task.project === selectedProject);
    }
    
    if (selectedGoal) {
      filtered = filtered.filter(task => task.goal === selectedGoal);
    }
    
    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  // Group tasks by status
  const tasksByStatus = {
    todo: filteredTasks.filter(task => task.status === 'todo'),
    in_progress: filteredTasks.filter(task => task.status === 'in_progress'),
    review: filteredTasks.filter(task => task.status === 'review'),
    done: filteredTasks.filter(task => task.status === 'done')
  };

  const taskColumns = [
    { title: 'To Do', count: tasksByStatus.todo.length, color: 'border-red-500/30', status: 'todo' },
    { title: 'In Progress', count: tasksByStatus.in_progress.length, color: 'border-yellow-500/30', status: 'in_progress' },
    { title: 'Review', count: tasksByStatus.review.length, color: 'border-blue-500/30', status: 'review' },
    { title: 'Done', count: tasksByStatus.done.length, color: 'border-pink/30', status: 'done' }
  ];

  return (
    <TechEmployeeLayout>
      <div className="p-6">
        {/* MyBoard Section */}
        <div className="mb-8">
          <h3 className="text-cream text-lg font-semibold mb-4">MyBoard</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardStats.map((stat, index) => (
              <div
                key={index}
                className={`p-6 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg border backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer text-center ${stat.color}`}
              >
                <h2 className="text-2xl font-bold mb-2">{stat.value}</h2>
                <p className="text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* My Projects Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-cream text-lg font-semibold">My projects</h3>
            <div className="flex gap-4">
              {/* Project Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProjectDropdown(!showProjectDropdown)}
                  className="bg-pink/20 border border-pink/30 rounded-lg px-4 py-2 text-cream hover:bg-pink/30 transition-all flex items-center gap-2"
                >
                  {selectedProject || 'choose a Project'}
                  <ChevronDown size={16} className={`transition-transform ${showProjectDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {showProjectDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-black/90 border border-pink/30 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto chat-scrollbar">
                    {availableProjects.map((project) => (
                      <div
                        key={project.id}
                        onClick={() => {
                          setSelectedProject(project.name);
                          setShowProjectDropdown(false);
                        }}
                        className="px-4 py-3 hover:bg-pink/20 cursor-pointer border-b border-pink/10 last:border-b-0"
                      >
                        <div className="text-cream text-sm font-medium">{project.name}</div>
                        <div className={`text-xs mt-1 ${
                          project.status === 'completed' ? 'text-green' :
                          project.status === 'in_progress' ? 'text-yellow-400' :
                          project.status === 'review' ? 'text-purple-400' :
                          project.status === 'planning' ? 'text-blue-400' :
                          'text-red-400'
                        }`}>
                          {project.status.replace('_', ' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Goal Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowGoalDropdown(!showGoalDropdown)}
                  className="bg-pink/20 border border-pink/30 rounded-lg px-4 py-2 text-cream hover:bg-pink/30 transition-all flex items-center gap-2"
                >
                  {selectedGoal || 'choose a Goal'}
                  <ChevronDown size={16} className={`transition-transform ${showGoalDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {showGoalDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-black/90 border border-pink/30 rounded-lg shadow-lg z-2 max-h-60 overflow-y-auto chat-scrollbar">
                    {availableGoals.map((goal) => (
                      <div
                        key={goal.id}
                        onClick={() => {
                          setSelectedGoal(goal.name);
                          setShowGoalDropdown(false);
                        }}
                        className="px-4 py-3 hover:bg-pink/20 cursor-pointer border-b border-pink/10 last:border-b-0"
                      >
                        <div className="text-cream text-sm font-medium">{goal.name}</div>
                        <div className="text-cream/60 text-xs mt-1">{goal.project}</div>
                        <div className={`text-xs mt-1 ${
                          goal.status === 'completed' ? 'text-green' :
                          goal.status === 'in_progress' ? 'text-yellow-400' :
                          goal.status === 'review' ? 'text-purple-400' :
                          goal.status === 'todo' ? 'text-blue-400' :
                          'text-red-400'
                        }`}>
                          {goal.status.replace('_', ' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Board Section */}
          <div className="bg-linear-to-br from-black/80 via-pink/40 to-black/80 border border-pink/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-6 backdrop-blur-md">
            <h4 className="text-cream text-center text-xl font-semibold mb-6">Board</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {taskColumns.map((column, index) => (
                <div
                  key={index}
                  className={`bg-black/40 border ${column.color} rounded-lg p-4 hover:bg-black/60 transition-all`}
                >
                  <div className="text-center mb-4">
                    <h5 className="text-cream text-lg font-semibold mb-2">{column.title}</h5>
                    <p className="text-cream/80 text-sm mb-2">Tasks in progress</p>
                    <p className="text-cream text-2xl font-bold">{column.count}</p>
                  </div>
                  
                  {/* Task List */}
                  <div className="space-y-2 max-h-40 overflow-y-auto chat-scrollbar">
                    {tasksByStatus[column.status as keyof typeof tasksByStatus].map((task) => (
                      <div
                        key={task.id}
                        className="bg-black/60 border border-pink/20 rounded-lg p-3 hover:bg-pink/10 transition-colors cursor-pointer"
                      >
                        <div className="text-cream text-sm font-medium mb-1">{task.title}</div>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded ${
                            task.priority === 'critical' ? 'bg-red-500/20 text-red-400' :
                            task.priority === 'high' ? 'bg-orange-500/20 text-orange-400' :
                            task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green/20 text-green'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                    
                    {tasksByStatus[column.status as keyof typeof tasksByStatus].length === 0 && (
                      <div className="text-cream/60 text-sm text-center py-4">
                        {selectedProject || selectedGoal ? 'No tasks found' : 'Select project/goal to view tasks'}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeDash;
