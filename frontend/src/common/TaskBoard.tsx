import React, { useState, useEffect } from "react";
import { Filter, Clock, User, MessageSquare, Calendar } from "lucide-react";

// Task interface
interface Task {
  _id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  project_id: string;
  project_name: string;
  goal_id?: string;
  goal_name?: string;
  assigned_to: string;
  assigned_to_name: string;
  estimated_hours: number;
  actual_hours: number;
  due_date: Date;
  created_at: Date;
  updated_at: Date;
  comments: TaskComment[];
}

interface TaskComment {
  _id: string;
  author: string;
  author_name: string;
  message: string;
  timestamp: Date;
}

interface Project {
  _id: string;
  name: string;
}

interface Goal {
  _id: string;
  title: string;
  project_id: string;
}

interface TaskBoardProps {
  onTaskClick: (task: Task) => void;
  onTaskStatusChange?: (taskId: string, newStatus: string) => void;
  userRole?: 'tech' | 'manager' | 'admin';
}

// Mock data
const mockProjects: Project[] = [
  { _id: "tech-1", name: "E-commerce Platform Redesign" },
  { _id: "tech-2", name: "Mobile App Backend API" },
  { _id: "tech-3", name: "Cloud Infrastructure Migration" },
  { _id: "tech-4", name: "AI-Powered Analytics Dashboard" },
];

const mockGoals: Goal[] = [
  { _id: "goal-1", title: "Frontend Development", project_id: "tech-1" },
  { _id: "goal-2", title: "Backend API", project_id: "tech-1" },
  { _id: "goal-3", title: "Database Design", project_id: "tech-2" },
  { _id: "goal-4", title: "Authentication System", project_id: "tech-2" },
  { _id: "goal-5", title: "Server Migration", project_id: "tech-3" },
  { _id: "goal-6", title: "Performance Optimization", project_id: "tech-3" },
];

const mockTasks: Task[] = [
  {
    _id: "task-1",
    title: "Implement User Authentication",
    description: "Create login/register functionality with JWT tokens",
    status: "todo",
    priority: "high",
    project_id: "tech-1",
    project_name: "E-commerce Platform Redesign",
    goal_id: "goal-1",
    goal_name: "Frontend Development",
    assigned_to: "user-1",
    assigned_to_name: "John Smith",
    estimated_hours: 8,
    actual_hours: 0,
    due_date: new Date("2024-11-15"),
    created_at: new Date("2024-10-20"),
    updated_at: new Date("2024-10-20"),
    comments: []
  },
  {
    _id: "task-2",
    title: "Design Product Catalog UI",
    description: "Create responsive product listing and detail pages",
    status: "in_progress",
    priority: "medium",
    project_id: "tech-1",
    project_name: "E-commerce Platform Redesign",
    goal_id: "goal-1",
    goal_name: "Frontend Development",
    assigned_to: "user-2",
    assigned_to_name: "Sarah Johnson",
    estimated_hours: 12,
    actual_hours: 6,
    due_date: new Date("2024-11-20"),
    created_at: new Date("2024-10-18"),
    updated_at: new Date("2024-10-24"),
    comments: [
      {
        _id: "comment-1",
        author: "user-2",
        author_name: "Sarah Johnson",
        message: "Working on the responsive design. Should be ready for review by tomorrow.",
        timestamp: new Date("2024-10-24T10:30:00")
      }
    ]
  },
  {
    _id: "task-3",
    title: "API Endpoint Testing",
    description: "Write comprehensive tests for all API endpoints",
    status: "review",
    priority: "medium",
    project_id: "tech-2",
    project_name: "Mobile App Backend API",
    goal_id: "goal-3",
    goal_name: "Database Design",
    assigned_to: "user-3",
    assigned_to_name: "Mike Chen",
    estimated_hours: 6,
    actual_hours: 7,
    due_date: new Date("2024-11-10"),
    created_at: new Date("2024-10-15"),
    updated_at: new Date("2024-10-23"),
    comments: []
  },
  {
    _id: "task-4",
    title: "Database Schema Optimization",
    description: "Optimize database queries and improve performance",
    status: "completed",
    priority: "high",
    project_id: "tech-3",
    project_name: "Cloud Infrastructure Migration",
    goal_id: "goal-5",
    goal_name: "Server Migration",
    assigned_to: "user-1",
    assigned_to_name: "John Smith",
    estimated_hours: 10,
    actual_hours: 12,
    due_date: new Date("2024-10-25"),
    created_at: new Date("2024-10-10"),
    updated_at: new Date("2024-10-24"),
    comments: [
      {
        _id: "comment-2",
        author: "user-1",
        author_name: "John Smith",
        message: "Optimization complete. Query performance improved by 40%.",
        timestamp: new Date("2024-10-24T14:15:00")
      }
    ]
  },
  {
    _id: "task-5",
    title: "Security Audit",
    description: "Conduct comprehensive security audit of the application",
    status: "todo",
    priority: "critical",
    project_id: "tech-2",
    project_name: "Mobile App Backend API",
    goal_id: "goal-4",
    goal_name: "Authentication System",
    assigned_to: "user-3",
    assigned_to_name: "Mike Chen",
    estimated_hours: 16,
    actual_hours: 0,
    due_date: new Date("2024-11-30"),
    created_at: new Date("2024-10-22"),
    updated_at: new Date("2024-10-22"),
    comments: []
  }
];

const TaskBoard: React.FC<TaskBoardProps> = ({ onTaskClick, onTaskStatusChange, userRole = 'tech' }) => {
  const [tasks] = useState<Task[]>(mockTasks);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(mockTasks);
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [availableGoals, setAvailableGoals] = useState<Goal[]>([]);

  // Filter goals based on selected project
  useEffect(() => {
    if (selectedProject) {
      const projectGoals = mockGoals.filter(goal => goal.project_id === selectedProject);
      setAvailableGoals(projectGoals);
      setSelectedGoal(""); // Reset goal selection when project changes
    } else {
      setAvailableGoals(mockGoals);
    }
  }, [selectedProject]);

  // Filter tasks based on selected project and goal
  useEffect(() => {
    let filtered = tasks;

    if (selectedProject) {
      filtered = filtered.filter(task => task.project_id === selectedProject);
    }

    if (selectedGoal) {
      filtered = filtered.filter(task => task.goal_id === selectedGoal);
    }

    setFilteredTasks(filtered);
  }, [tasks, selectedProject, selectedGoal]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'bg-gray/20 text-gray-300 border-gray/40';
      case 'in_progress': return 'bg-blue/20 text-blue-400 border-blue/40';
      case 'review': return 'bg-yellow/20 text-yellow-400 border-yellow/40';
      case 'completed': return 'bg-green/20 text-green-400 border-green/40';
      default: return 'bg-gray/20 text-gray-300 border-gray/40';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-orange-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusTitle = (status: string) => {
    switch (status) {
      case 'todo': return 'To Do';
      case 'in_progress': return 'In Progress';
      case 'review': return 'Review';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter(task => task.status === status);
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, task: Task) => {
    if (userRole !== 'manager' && userRole !== 'admin') {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', task._id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && onTaskStatusChange) {
      onTaskStatusChange(taskId, newStatus);
    }
  };

  const statuses = ['todo', 'in_progress', 'review', 'completed'];

  return (
    <div className="bg-black/60 border-2 border-cream/20 rounded-2xl p-6 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-cream">Task Board</h3>
        <div className="flex items-center gap-4">
          {/* Project Filter */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-cream/60" />
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="bg-black/40 border border-cream/20 rounded-lg px-3 py-2 text-cream text-sm focus:ring-2 focus:ring-cream focus:outline-none"
            >
              <option value="">All Projects</option>
              {mockProjects.map(project => (
                <option key={project._id} value={project._id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {/* Goal Filter */}
          <div className="flex items-center gap-2">
            <select
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="bg-black/40 border border-cream/20 rounded-lg px-3 py-2 text-cream text-sm focus:ring-2 focus:ring-cream focus:outline-none"
              disabled={!selectedProject}
            >
              <option value="">All Goals</option>
              {availableGoals.map(goal => (
                <option key={goal._id} value={goal._id}>
                  {goal.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Task Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statuses.map(status => {
          const statusTasks = getTasksByStatus(status);
          return (
            <div 
              key={status} 
              className="bg-black/40 border border-cream/20 rounded-xl p-4"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, status)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-cream">{getStatusTitle(status)}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
                  {statusTasks.length}
                </span>
              </div>

              {/* Task Cards */}
              <div className="space-y-3">
                {statusTasks.map(task => (
                  <div
                    key={task._id}
                    draggable={userRole === 'manager' || userRole === 'admin'}
                    onDragStart={(e) => handleDragStart(e, task)}
                    onClick={() => onTaskClick(task)}
                    className={`bg-black/30 border border-cream/10 rounded-lg p-3 hover:border-cream/30 hover:bg-black/50 transition-all duration-200 cursor-pointer group ${
                      (userRole === 'manager' || userRole === 'admin') ? 'cursor-move' : ''
                    }`}
                  >
                    {/* Task Header */}
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="text-cream/90 font-medium text-sm group-hover:text-cream transition-colors line-clamp-2">
                        {task.title}
                      </h5>
                      <span className={`text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                    </div>

                    {/* Task Description */}
                    <p className="text-cream/60 text-xs mb-3 line-clamp-2">
                      {task.description}
                    </p>

                    {/* Task Meta */}
                    <div className="space-y-2">
                      {/* Project & Goal */}
                      <div className="text-xs text-cream/50">
                        <p className="truncate">{task.project_name}</p>
                        {task.goal_name && (
                          <p className="truncate">Goal: {task.goal_name}</p>
                        )}
                      </div>

                      {/* Task Info */}
                      <div className="flex items-center justify-between text-xs text-cream/60">
                        <div className="flex items-center gap-1">
                          <User size={12} />
                          <span className="truncate">{task.assigned_to_name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{task.actual_hours}h/{task.estimated_hours}h</span>
                        </div>
                      </div>

                      {/* Due Date & Comments */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-cream/50">
                          <Calendar size={12} />
                          <span>{new Date(task.due_date).toLocaleDateString()}</span>
                        </div>
                        {task.comments.length > 0 && (
                          <div className="flex items-center gap-1 text-cream/50">
                            <MessageSquare size={12} />
                            <span>{task.comments.length}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty State */}
                {statusTasks.length === 0 && (
                  <div className="text-center py-8 text-cream/40">
                    <p className="text-sm">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-cream/20">
        <div className="flex items-center justify-between text-sm text-cream/70">
          <span>Total Tasks: {filteredTasks.length}</span>
          <div className="flex gap-4">
            <span>To Do: {getTasksByStatus('todo').length}</span>
            <span>In Progress: {getTasksByStatus('in_progress').length}</span>
            <span>Review: {getTasksByStatus('review').length}</span>
            <span>Completed: {getTasksByStatus('completed').length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;
