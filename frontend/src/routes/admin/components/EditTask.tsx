import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";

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

interface EditTaskData {
  description: string;
  est_time: number;
  act_time: number;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  comments: ITaskComment[];
}

const EditTask: React.FC = () => {
  const { projectId, goalId, taskId } = useParams<{ 
    projectId: string; 
    goalId: string; 
    taskId: string; 
  }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState<EditTaskData>({
    description: '',
    est_time: 0,
    act_time: 0,
    status: 'todo',
    comments: []
  });

  const [newComment, setNewComment] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof EditTaskData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock task data - in real app, fetch from API using taskId
  useEffect(() => {
    const loadTaskData = async () => {
      try {
        // Mock task data
        const mockTask: Task = {
          _id: taskId || "1",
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
        };

        setTask(mockTask);
        setFormData({
          description: mockTask.description || '',
          est_time: mockTask.est_time || 0,
          act_time: mockTask.act_time || 0,
          status: mockTask.status,
          comments: mockTask.comments || []
        });
      } catch (error) {
        console.error('Error loading task data:', error);
        navigate(`/admin/projects/${projectId}/goals/${goalId}/edit`);
      }
    };

    if (taskId) {
      loadTaskData();
    }
  }, [taskId, projectId, goalId, navigate]);

  const handleInputChange = (field: keyof EditTaskData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EditTaskData, string>> = {};

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.est_time || formData.est_time <= 0) {
      newErrors.est_time = 'Estimated time is required and must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log('Updating task:', formData);
      // Here you would typically send data to your backend API
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to goal edit
      navigate(`/admin/projects/${projectId}/goals/${goalId}/edit`);
    } catch (error) {
      console.error('Error updating task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: ITaskComment = {
      sender_id: "current_user_id", // In real app, get from auth context
      message: newComment
    };

    setFormData(prev => ({
      ...prev,
      comments: [...prev.comments, comment]
    }));
    setNewComment('');
  };

  const handleBack = () => {
    navigate(`/admin/projects/${projectId}/goals/${goalId}/edit`);
  };

  const handleCancel = () => {
    navigate(`/admin/projects/${projectId}/goals/${goalId}/edit`);
  };

  if (!task) {
    return (
      <div className="min-h-screen bg-linear-to-br from-black via-gray to-black text-white flex items-center justify-center" style={{ fontFamily: 'var(--font-Poppins)' }}>
        <div className="text-white/70">Loading task...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-black via-gray to-black text-white" style={{ fontFamily: 'var(--font-Poppins)' }}>
      {/* Header */}
      <div className="border-b border-gray/40 bg-black/40">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors text-sm"
            >
              <ArrowLeft size={20} />
              <span>goal 1</span>
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">task Edit Screen</h1>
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

      {/* Task Title */}
      <div className="px-6 py-4 border-b border-gray/40 bg-black/20">
        <h3 className="text-parrot text-lg font-medium">task 1</h3>
        <p className="text-white/70 text-sm">{task.title}</p>
      </div>

      {/* Content */}
      <div className="flex justify-center p-6">
        <div className="w-full max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Description */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={6}
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none ${
                  errors.description ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter task description..."
                disabled={isSubmitting}
              />
              {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
            </div>

            {/* Estimated Time and Actual Time Row */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Estimated Time (hours)</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={formData.est_time}
                  onChange={(e) => handleInputChange('est_time', e.target.value)}
                  placeholder="e.g., 4"
                  className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                    errors.est_time ? 'border-red-500' : 'border-gray/30'
                  }`}
                  disabled={isSubmitting}
                />
                {errors.est_time && <p className="text-red-400 text-sm mt-1">{errors.est_time}</p>}
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Actual Time (hours)</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={formData.act_time}
                  onChange={(e) => handleInputChange('act_time', e.target.value)}
                  placeholder="e.g., 4.5"
                  className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value as 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled')}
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

            {/* Comments Section */}
            <div className="bg-black/20 border border-gray/30 rounded-xl p-6">
              <h4 className="text-white text-lg font-medium mb-4">Comments</h4>
              
              {/* Existing Comments */}
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto chat-scrollbar">
                {formData.comments.map((comment, index) => (
                  <div key={index} className="bg-black/40 border border-gray/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/90 text-sm font-medium">User {comment.sender_id}</span>
                      <span className="text-white/50 text-xs">
                        {new Date().toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-white/90 text-sm">{comment.message}</p>
                  </div>
                ))}
                {formData.comments.length === 0 && (
                  <p className="text-white/50 text-sm text-center py-8">No comments yet</p>
                )}
              </div>

              {/* Add New Comment */}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="add new comment"
                  className="flex-1 bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={handleAddComment}
                  className="bg-parrot/20 text-parrot border border-parrot/40 px-6 py-3 rounded-xl text-sm hover:bg-parrot/30 transition-colors flex items-center gap-2"
                  disabled={isSubmitting}
                >
                  <Send size={16} />
                  Send
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 text-white/70 hover:text-white border border-gray/30 rounded-xl hover:bg-gray/20 transition-all"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-black font-medium rounded-xl transition-all"
              >
                {isSubmitting ? 'Updating Task...' : 'Update Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTask;
