import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

// Task form data interface
interface AddTaskData {
  title: string;
  description: string;
  duration: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  created_at: string;
}

// Comment interface
interface TaskComment {
  id: string;
  message: string;
  timestamp: Date;
  sender: string;
}

interface AddTaskProps {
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

const AddTask: React.FC<AddTaskProps> = ({ 
  Layout, 
  basePath, 
  userName = "User" 
}) => {
  const { projectId, goalId } = useParams<{ projectId: string; goalId: string }>();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState<AddTaskData>({
    title: '',
    description: '',
    duration: '',
    status: 'todo',
    created_at: new Date().toISOString().split('T')[0]
  });

  // Comments state
  const [comments, setComments] = useState<TaskComment[]>([
    {
      id: '1',
      message: 'Task requirements have been reviewed and approved',
      timestamp: new Date(Date.now() - 3600000),
      sender: 'Project Manager'
    },
    {
      id: '2',
      message: 'Please ensure to follow the coding standards outlined in the documentation',
      timestamp: new Date(Date.now() - 1800000),
      sender: 'Tech Lead'
    },
    {
      id: '3',
      message: 'Estimated completion time looks reasonable for this scope',
      timestamp: new Date(Date.now() - 900000),
      sender: 'Senior Developer'
    }
  ]);

  const [newComment, setNewComment] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof AddTaskData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof AddTaskData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof AddTaskData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    } else if (isNaN(Number(formData.duration)) || Number(formData.duration) <= 0) {
      newErrors.duration = 'Duration must be a positive number';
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
      console.log('Creating task:', formData);
      // Here you would typically send data to your backend API
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to goal edit
      navigate(`${basePath}/projects/${projectId}/goals/${goalId}/edit`);
    } catch (error) {
      console.error('Error creating task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle back navigation
  const handleBack = () => {
    navigate(`${basePath}/projects/${projectId}/goals/${goalId}/edit`);
  };

  // Handle add comment
  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: TaskComment = {
      id: Date.now().toString(),
      message: newComment.trim(),
      timestamp: new Date(),
      sender: userName
    };

    setComments(prev => [...prev, comment]);
    setNewComment('');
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
      title="Add Task"
      subtitle="Create a new task for the project goal"
      userName={userName}
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="min-h-screen text-white">
        {/* Header */}
        <div className="border-b border-gray/40 bg-black/40">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors text-sm"
              >
                <ArrowLeft size={20} />
                <span className="text-parrot">← goal {goalId}</span>
              </button>
              <div>
                <h1 className="text-xl font-bold text-white">Task Add Screen</h1>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-parrot text-sm font-medium">New Task</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleBack}
              className="text-white/70 hover:text-white transition-colors p-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Task Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                  errors.title ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter task title"
                disabled={isSubmitting}
              />
              {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none h-32 ${
                  errors.description ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter task description"
                disabled={isSubmitting}
              />
              {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
            </div>

            {/* Duration and Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Duration (hours)</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                    errors.duration ? 'border-red-500' : 'border-gray/30'
                  }`}
                  placeholder="0.0"
                  disabled={isSubmitting}
                />
                {errors.duration && <p className="text-red-400 text-sm mt-1">{errors.duration}</p>}
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value as any)}
                  className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                  disabled={isSubmitting}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Created Date */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Created Date</label>
              <input
                type="date"
                value={formData.created_at}
                onChange={(e) => handleInputChange('created_at', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                disabled={isSubmitting}
              />
            </div>

            {/* Comments Section */}
            <div className="bg-black/40 border border-gray/40 rounded-xl p-6">
              <h3 className="text-lg font-medium text-white/90 mb-4">Comments</h3>
              
              {/* Existing Comments */}
              <div className="space-y-3 mb-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="bg-black/30 border border-gray/30 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-parrot text-sm font-medium">{comment.sender}</span>
                      <span className="text-white/50 text-xs">
                        {comment.timestamp.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-white/90 text-sm">{comment.message}</p>
                  </div>
                ))}
              </div>

              {/* Add New Comment */}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1 bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all text-sm"
                  placeholder="Add new comment"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                />
                <button
                  type="button"
                  onClick={handleAddComment}
                  className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-lg text-sm hover:bg-parrot/30 transition-colors"
                >
                  Send
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-3 bg-gray/20 text-white/70 border border-gray/40 rounded-xl font-medium hover:bg-gray/30 hover:text-white transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-black rounded-xl font-medium py-3 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Save size={16} />
                {isSubmitting ? 'Creating Task...' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AddTask;
