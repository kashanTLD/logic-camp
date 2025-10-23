import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Edit, Trash2, Upload, Plus } from "lucide-react";
// AddTaskModal no longer needed - using AddTask screen instead

// Task interface matching the model
interface ITaskComment {
  sender_id: string;
  message: string;
}

interface Task {
  _id: string;
  project_id: string;
  goal_id?: string;
  tech_employee_id?: string;
  title: string;
  description?: string;
  comments?: ITaskComment[];
  est_time?: number;
  act_time?: number;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  completed_at?: Date;
  created_at: Date;
  updated_at: Date;
}

// Goal edit data interface
interface EditGoalData {
  _id: string;
  title: string;
  description: string;
  create_date: string;
  end_date: string;
  support_employee_id?: string;
  support_employee_name?: string;
}

interface EditGoalProps {
  Layout: React.ComponentType<{
    title: string;
    subtitle: string;
    userName: string;
    notificationCount: number;
    onNotificationClick: () => void;
    onProfileClick: () => void;
    children: React.ReactNode;
  }>;
  basePath: string; // e.g., "/admin" or "/tech"
  userName?: string;
}

const EditGoal: React.FC<EditGoalProps> = ({ 
  Layout, 
  basePath, 
  userName = "User" 
}) => {
  const { projectId, goalId } = useParams<{ projectId: string; goalId: string }>();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState<EditGoalData>({
    _id: goalId || "",
    title: "",
    description: "",
    create_date: "",
    end_date: "",
    support_employee_id: "",
    support_employee_name: ""
  });

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([
    {
      _id: "1",
      project_id: projectId || "1",
      goal_id: goalId || "1",
      tech_employee_id: "emp_001",
      title: "Setup project structure",
      description: "Initialize project with proper folder structure",
      est_time: 4,
      act_time: 4.5,
      status: "completed",
      completed_at: new Date("2024-10-16"),
      created_at: new Date("2024-10-15"),
      updated_at: new Date("2024-10-16"),
      comments: [
        {
          sender_id: "user_001",
          message: "Project structure completed successfully"
        }
      ]
    },
    {
      _id: "2",
      project_id: projectId || "1",
      goal_id: goalId || "1",
      tech_employee_id: "emp_002",
      title: "Design database schema",
      description: "Create database tables and relationships",
      est_time: 16,
      act_time: 12,
      status: "in_progress",
      created_at: new Date("2024-10-16"),
      updated_at: new Date("2024-10-18"),
      comments: []
    },
    {
      _id: "3",
      project_id: projectId || "1",
      goal_id: goalId || "1",
      tech_employee_id: "emp_003",
      title: "Implement user authentication",
      description: "Add login and registration functionality",
      est_time: 8,
      status: "todo",
      created_at: new Date("2024-10-18"),
      updated_at: new Date("2024-10-18")
    },
    {
      _id: "4",
      project_id: projectId || "1",
      goal_id: goalId || "1",
      tech_employee_id: "emp_004",
      title: "Create user dashboard",
      description: "Build main user interface dashboard",
      est_time: 12,
      status: "todo",
      created_at: new Date("2024-10-19"),
      updated_at: new Date("2024-10-19")
    },
    {
      _id: "5",
      project_id: projectId || "1",
      goal_id: goalId || "1",
      tech_employee_id: "emp_005",
      title: "Integrate payment system",
      description: "Add payment processing functionality",
      est_time: 20,
      status: "review",
      created_at: new Date("2024-10-20"),
      updated_at: new Date("2024-10-20")
    }
  ]);

  const [errors, setErrors] = useState<Partial<Record<keyof EditGoalData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Remove modal state as we're using a screen now

  // Load goal data when component mounts
  useEffect(() => {
    // Simulate loading goal data from API
    const loadGoalData = async () => {
      try {
        // Mock goal data - in real app, fetch from API using goalId
        const mockGoalData = {
          _id: goalId || "1",
          title: "E-commerce Platform Development",
          description: "Develop a complete e-commerce platform with user authentication, product catalog, shopping cart, and payment integration. The platform should be responsive and include an admin panel for managing products and orders.",
          create_date: "2024-10-10",
          end_date: "2024-12-15",
          support_employee_id: "sup_001",
          support_employee_name: "Sarah Johnson"
        };
        
        setFormData(mockGoalData);
      } catch (error) {
        console.error('Error loading goal data:', error);
        navigate(`${basePath}/projects/edit/${projectId}`);
      }
    };

    if (goalId) {
      loadGoalData();
    }
  }, [goalId, projectId, navigate, basePath]);

  // Handle input changes
  const handleInputChange = (field: keyof EditGoalData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EditGoalData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log('Updating goal:', formData);
      // Here you would typically send data to your backend API
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to project edit
      navigate(`${basePath}/projects/edit/${projectId}`);
    } catch (error) {
      console.error('Error updating goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle back navigation
  const handleBack = () => {
    navigate(`${basePath}/projects/edit/${projectId}`);
  };

  // Delete task
  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task._id !== taskId));
  };

  // handleAddTask removed - tasks are now added via AddTask screen

  // Edit task - navigate to EditTask screen
  const handleEditTask = (task: Task) => {
    navigate(`${basePath}/projects/${projectId}/goals/${goalId}/tasks/${task._id}/edit`);
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-parrot/20 text-parrot border border-parrot/30';
      case 'in_progress': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'review': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'todo': return 'bg-gray/20 text-gray border border-gray/30';
      case 'cancelled': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      default: return 'bg-gray/20 text-gray border border-gray/30';
    }
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <Layout
      title="Goal Edit"
      subtitle="Edit goal details and manage tasks"
      userName={userName}
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="min-h-screen text-cream">
        {/* Header */}
        <div className="border-b border-gray/40 bg-black/40">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors text-sm"
              >
                <ArrowLeft size={20} />
                <span>E-commerce Website Development</span>
              </button>
              <div>
                <h1 className="text-xl font-bold text-cream">Goal Edit Screen</h1>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-parrot text-sm font-medium">Goal {goalId}</span>
                  <span className="text-parrot text-sm">Support Employee</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleBack}
              className="text-cream/70 hover:text-cream transition-colors p-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col min-h-[calc(100vh-120px)]">
          {/* Left Side - Goal Details */}
          <div className="p-6 border-r border-gray/40 overflow-y-auto chat-scrollbar">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Description */}
              <div>
                <label className="block text-cream/70 text-sm mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={`bg-black/40 border rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none h-40 w-full ${
                    errors.description ? 'border-red-500' : 'border-gray/30'
                  }`}
                  placeholder="Enter goal description"
                  disabled={isSubmitting}
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
              </div>

              {/* Files Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-cream/70 text-sm">Files</label>
                  <button
                    type="button"
                    className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors flex items-center gap-2"
                  >
                    <Upload size={16} />
                    Upload
                  </button>
                </div>
                <div className="bg-black/40 border border-gray/30 rounded-xl p-8 flex items-center justify-center">
                  <span className="text-cream/50 text-sm">No files uploaded</span>
                </div>
              </div>

              {/* Date Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-cream/70 text-sm mb-2">Create Date</label>
                  <input
                    type="date"
                    value={formData.create_date}
                    onChange={(e) => handleInputChange('create_date', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-cream/70 text-sm mb-2">End Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => handleInputChange('end_date', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Support Employee */}
              <div>
                <label className="block text-cream/70 text-sm mb-2">Support Employee</label>
                <select
                  value={formData.support_employee_id}
                  onChange={(e) => handleInputChange('support_employee_id', e.target.value)}
                  className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                  disabled={isSubmitting}
                >
                  <option value="">Select Support Employee</option>
                  <option value="sup_001">Sarah Johnson</option>
                  <option value="sup_002">Michael Brown</option>
                  <option value="sup_003">Lisa Anderson</option>
                  <option value="sup_004">Jennifer Martinez</option>
                  <option value="sup_005">Chris Garcia</option>
                </select>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-black rounded-xl font-medium py-3 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Save size={16} />
                {isSubmitting ? 'Updating Goal...' : 'Update Goal'}
              </button>
            </form>
          </div>

          {/* Right Side - Tasks */}
          <div className="p-6 overflow-y-auto chat-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-cream/90">All Tasks</h3>
              <div className="flex gap-2">
                <button 
                  onClick={() => navigate(`${basePath}/projects/${projectId}/goals/${goalId}/tasks/add`)}
                  className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Task
                </button>
                <button className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors">
                  Filter
                </button>
              </div>
            </div>

            {/* Tasks Table Header */}
            <div className="grid grid-cols-6 gap-3 p-4 border-b border-gray/40 bg-black/40 rounded-t-xl">
              <div className="text-cream/90 font-medium text-sm">Title</div>
              <div className="text-cream/90 font-medium text-sm">Description</div>
              <div className="text-cream/90 font-medium text-sm">Est. Time</div>
              <div className="text-cream/90 font-medium text-sm">Act. Time</div>
              <div className="text-cream/90 font-medium text-sm">Status</div>
              <div className="text-cream/90 font-medium text-sm text-center">Actions</div>
            </div>

            {/* Tasks List */}
            <div className="divide-y divide-gray/30 bg-black/40 rounded-b-xl">
              {tasks.map((task) => (
                <div key={task._id} className="grid grid-cols-6 gap-3 p-4 hover:bg-gray/20 transition-all items-center">
                  <div className="text-cream/90 text-sm truncate">{task.title}</div>
                  <div className="text-cream/70 text-sm truncate">{task.description}</div>
                  <div className="text-cream/70 text-sm">{task.est_time ? `${task.est_time}h` : '-'}</div>
                  <div className="text-cream/70 text-sm">{task.act_time ? `${task.act_time}h` : '-'}</div>
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex gap-2 justify-center">
                    <button 
                      onClick={() => handleEditTask(task)}
                      className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition-all"
                    >
                      <Edit size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteTask(task._id)}
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AddTask is now a separate screen, no modal needed */}
      </div>
    </Layout>
  );
};

export default EditGoal;
