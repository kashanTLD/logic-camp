import React, { useState, useEffect } from "react";
import { X, Save, Edit, Trash2, Upload } from "lucide-react";

// Task interface
interface Task {
  _id: string;
  title: string;
  description: string;
  goal: string;
  status: 'pending' | 'in_progress' | 'completed';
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

// Modal props interface
interface EditGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goalData: EditGoalData) => void;
  goalData: EditGoalData | null;
  projectName?: string;
}

const EditGoalModal: React.FC<EditGoalModalProps> = ({
  isOpen,
  onClose,
  onSave,
  goalData,
  projectName = "Project"
}) => {
  // Form state
  const [formData, setFormData] = useState<EditGoalData>({
    _id: "",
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
      title: "Setup project structure",
      description: "Initialize project with proper folder structure",
      goal: "Development Setup",
      status: "completed",
      created_at: new Date("2024-10-15"),
      updated_at: new Date("2024-10-16")
    },
    {
      _id: "2", 
      title: "Design database schema",
      description: "Create database tables and relationships",
      goal: "Database Design",
      status: "in_progress",
      created_at: new Date("2024-10-16"),
      updated_at: new Date("2024-10-18")
    },
    {
      _id: "3",
      title: "Implement user authentication",
      description: "Add login and registration functionality",
      goal: "Authentication",
      status: "pending",
      created_at: new Date("2024-10-18"),
      updated_at: new Date("2024-10-18")
    }
  ]);

  const [errors, setErrors] = useState<Partial<Record<keyof EditGoalData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", goal: "" });

  // Load goal data when modal opens
  useEffect(() => {
    if (goalData && isOpen) {
      setFormData({
        _id: goalData._id,
        title: goalData.title,
        description: goalData.description,
        create_date: goalData.create_date,
        end_date: goalData.end_date,
        support_employee_id: goalData.support_employee_id || "",
        support_employee_name: goalData.support_employee_name || ""
      });
    }
  }, [goalData, isOpen]);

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
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error updating goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle close
  const handleClose = () => {
    if (!isSubmitting) {
      setErrors({});
      onClose();
    }
  };

  // Add new task
  const handleAddTask = () => {
    if (newTask.title && newTask.description) {
      const task: Task = {
        _id: Date.now().toString(),
        title: newTask.title,
        description: newTask.description,
        goal: newTask.goal,
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date()
      };
      setTasks(prev => [...prev, task]);
      setNewTask({ title: "", description: "", goal: "" });
      setShowAddTask(false);
    }
  };

  // Delete task
  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task._id !== taskId));
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-300';
      case 'in_progress': return 'bg-yellow-500/20 text-yellow-300';
      case 'pending': return 'bg-gray-500/20 text-gray-300';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-black/90 border border-gray/40 rounded-2xl w-full max-w-4xl h-[90vh] backdrop-blur-md flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray/40">
          <div className="flex items-center gap-4">
            <button
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors text-sm"
            >
              <span>← {projectName}</span>
            </button>
            <div>
              <h2 className="text-xl font-bold text-white">Goal Edit Screen</h2>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-parrot text-sm font-medium">Goal 1</span>
                <span className="text-green-400 text-sm">Support Employee</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex">
          {/* Left Side - Goal Details */}
          <div className="w-1/2 p-6 border-r border-gray/40 overflow-y-auto chat-scrollbar">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Description */}
              <div>
                <label className="block text-white/70 text-sm mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none h-32 ${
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
                  <label className="block text-white/70 text-sm">Files</label>
                  <button
                    type="button"
                    className="bg-parrot/20 text-parrot border border-parrot/40 px-3 py-1 rounded-lg text-sm hover:bg-parrot/30 transition-colors flex items-center gap-1"
                  >
                    <Upload size={14} />
                    Upload
                  </button>
                </div>
                <div className="bg-black/40 border border-gray/30 rounded-lg p-4 h-24 flex items-center justify-center">
                  <span className="text-white/50 text-sm">No files uploaded</span>
                </div>
              </div>

              {/* Date Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Create Date</label>
                  <input
                    type="date"
                    value={formData.create_date}
                    onChange={(e) => handleInputChange('create_date', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">End Date</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => handleInputChange('end_date', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-black rounded-lg font-medium py-3 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Save size={16} />
                {isSubmitting ? 'Updating...' : 'Update Goal'}
              </button>
            </form>
          </div>

          {/* Right Side - Tasks */}
          <div className="w-1/2 p-6 overflow-y-auto chat-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white/90">All Tasks</h3>
              <button
                onClick={() => setShowAddTask(true)}
                className="bg-parrot/20 text-parrot border border-parrot/40 px-3 py-1 rounded-lg text-sm hover:bg-parrot/30 transition-colors"
              >
                Filter
              </button>
            </div>

            {/* Tasks Table Header */}
            <div className="grid grid-cols-5 gap-2 p-3 border-b border-gray/30 bg-gray/20 rounded-t-lg">
              <div className="text-white/90 font-medium text-xs">Title</div>
              <div className="text-white/90 font-medium text-xs">Description</div>
              <div className="text-white/90 font-medium text-xs">Goal</div>
              <div className="text-white/90 font-medium text-xs">Status</div>
              <div className="text-white/90 font-medium text-xs text-center">Actions</div>
            </div>

            {/* Tasks List */}
            <div className="divide-y divide-gray/20 bg-black/20 rounded-b-lg">
              {tasks.map((task) => (
                <div key={task._id} className="grid grid-cols-5 gap-2 p-3 hover:bg-gray/10 transition-all items-center">
                  <div className="text-white/90 text-xs truncate">{task.title}</div>
                  <div className="text-white/70 text-xs truncate">{task.description}</div>
                  <div className="text-white/70 text-xs truncate">{task.goal}</div>
                  <div>
                    <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex gap-1 justify-center">
                    <button className="p-1 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition-all">
                      <Edit size={12} />
                    </button>
                    <button 
                      onClick={() => handleDeleteTask(task._id)}
                      className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-all"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Task Form */}
            {showAddTask && (
              <div className="mt-4 bg-black/30 border border-gray/30 rounded-lg p-4">
                <h4 className="text-white/90 mb-3 text-sm">Add New Task</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Task title"
                    value={newTask.title}
                    onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-black/40 border border-gray/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={newTask.description}
                    onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-black/40 border border-gray/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Goal"
                    value={newTask.goal}
                    onChange={(e) => setNewTask(prev => ({ ...prev, goal: e.target.value }))}
                    className="w-full bg-black/40 border border-gray/30 rounded px-3 py-2 text-white text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddTask}
                      className="bg-parrot/20 text-parrot border border-parrot/40 px-3 py-2 rounded text-sm hover:bg-parrot/30"
                    >
                      Add Task
                    </button>
                    <button
                      onClick={() => setShowAddTask(false)}
                      className="bg-gray/20 text-white/70 border border-gray/40 px-3 py-2 rounded text-sm hover:bg-gray/30"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditGoalModal;
