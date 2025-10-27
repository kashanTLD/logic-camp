import React, { useState, useEffect } from "react";
import { X, Clock, User, Calendar, MessageSquare, Send, AlertCircle } from "lucide-react";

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

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onTaskUpdate: (updatedTask: Task) => void;
  onTaskDelete?: (taskId: string) => void;
  userRole?: 'tech' | 'manager' | 'admin';
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  isOpen,
  onClose,
  onTaskUpdate,
  onTaskDelete,
  userRole = 'tech'
}) => {
  const [editedTask, setEditedTask] = useState<Task | null>(null);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setEditedTask({ ...task });
    }
  }, [task]);

  if (!isOpen || !task || !editedTask) return null;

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

  const handleStatusChange = (newStatus: string) => {
    setEditedTask(prev => prev ? { ...prev, status: newStatus as any, updated_at: new Date() } : null);
  };

  const handleActualHoursChange = (hours: number) => {
    setEditedTask(prev => prev ? { ...prev, actual_hours: hours, updated_at: new Date() } : null);
  };

  const handleEstimatedHoursChange = (hours: number) => {
    setEditedTask(prev => prev ? { ...prev, estimated_hours: hours, updated_at: new Date() } : null);
  };

  const handleDeleteTask = async () => {
    if (!editedTask || !onTaskDelete) return;
    
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      setIsSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      onTaskDelete(editedTask._id);
      setIsSubmitting(false);
      onClose();
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !editedTask) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const comment: TaskComment = {
      _id: `comment-${Date.now()}`,
      author: "current-user",
      author_name: "Tech Employee",
      message: newComment.trim(),
      timestamp: new Date()
    };

    const updatedTask = {
      ...editedTask,
      comments: [comment, ...editedTask.comments],
      updated_at: new Date()
    };

    setEditedTask(updatedTask);
    setNewComment("");
    setIsSubmitting(false);
  };

  const handleSave = async () => {
    if (!editedTask) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    onTaskUpdate(editedTask);
    setIsSubmitting(false);
    onClose();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-black/90 border-2 border-cream/20 rounded-2xl w-full max-w-6xl h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-cream/20">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-cream">Task Details</h2>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(editedTask.status)}`}>
              {editedTask.status.replace('_', ' ').toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {(userRole === 'manager' || userRole === 'admin') && (
              <>
                <button
                  onClick={handleDeleteTask}
                  disabled={isSubmitting}
                  className="bg-red-500/20 hover:bg-red-500/30 disabled:opacity-50 text-red-400 border border-red-500/40 hover:border-red-500/60 px-3 py-1 rounded-lg text-sm transition-colors"
                >
                  Delete
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="text-cream/60 hover:text-cream transition-colors p-2"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            {/* Left Column - Task Details */}
            <div className="lg:col-span-2 space-y-6 overflow-y-auto">
              {/* Task Info */}
              <div className="bg-black/40 border border-cream/20 rounded-xl p-4">
                <h3 className="text-lg font-medium text-cream mb-4">{editedTask.title}</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-cream/70 text-sm mb-2">Description</label>
                    <p className="text-cream/90 leading-relaxed">{editedTask.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/70 text-sm mb-2">Project</label>
                      <p className="text-cream/90">{editedTask.project_name}</p>
                    </div>
                    {editedTask.goal_name && (
                      <div>
                        <label className="block text-cream/70 text-sm mb-2">Goal</label>
                        <p className="text-cream/90">{editedTask.goal_name}</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/70 text-sm mb-2">Assigned To</label>
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-cream/60" />
                        <span className="text-cream/90">{editedTask.assigned_to_name}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-cream/70 text-sm mb-2">Priority</label>
                      <span className={`font-medium ${getPriorityColor(editedTask.priority)}`}>
                        {editedTask.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/70 text-sm mb-2">Due Date</label>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-cream/60" />
                        <span className="text-cream/90">
                          {new Date(editedTask.due_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-cream/70 text-sm mb-2">Created</label>
                      <span className="text-cream/90">
                        {new Date(editedTask.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              <div className="bg-black/40 border border-cream/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare size={18} className="text-cream" />
                  <h4 className="text-cream font-medium">Comments ({editedTask.comments.length})</h4>
                </div>

                {/* Add Comment */}
                <div className="mb-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-cream/20 rounded-full flex items-center justify-center text-cream text-sm font-medium">
                      TE
                    </div>
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Add a comment..."
                        className="w-full bg-black/40 border border-cream/20 rounded-lg p-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none resize-none"
                        rows={2}
                      />
                      <button
                        onClick={handleAddComment}
                        disabled={!newComment.trim() || isSubmitting}
                        className="mt-2 bg-cream/20 hover:bg-cream/30 disabled:opacity-50 disabled:cursor-not-allowed text-cream border border-cream/40 px-3 py-1 rounded-lg text-sm transition-colors flex items-center gap-2"
                      >
                        <Send size={14} />
                        {isSubmitting ? 'Adding...' : 'Add Comment'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {editedTask.comments.map((comment) => (
                    <div key={comment._id} className="flex gap-3">
                      <div className="w-8 h-8 bg-cream/20 rounded-full flex items-center justify-center text-cream text-xs font-medium">
                        {comment.author_name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="bg-black/30 border border-cream/10 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-cream text-sm">{comment.author_name}</span>
                            <span className="text-cream/50 text-xs">
                              {new Date(comment.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-cream/80 text-sm leading-relaxed">{comment.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {editedTask.comments.length === 0 && (
                    <div className="text-center py-4 text-cream/50">
                      <p className="text-sm">No comments yet. Be the first to comment!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Task Management */}
            <div className="space-y-6 overflow-y-auto">
              {/* Status Management */}
              <div className="bg-black/40 border border-cream/20 rounded-xl p-4">
                <h4 className="text-cream font-medium mb-4">Status Management</h4>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-cream/70 text-sm mb-2">Current Status</label>
                    <select
                      value={editedTask.status}
                      onChange={(e) => handleStatusChange(e.target.value)}
                      className="w-full bg-black/40 border border-cream/20 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                    >
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="review">Review</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Time Tracking */}
              <div className="bg-black/40 border border-cream/20 rounded-xl p-4">
                <h4 className="text-cream font-medium mb-4">Time Tracking</h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-cream/70 text-sm mb-2">Estimated Hours</label>
                    {(userRole === 'manager' || userRole === 'admin') ? (
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={editedTask.estimated_hours}
                        onChange={(e) => handleEstimatedHoursChange(parseFloat(e.target.value) || 0)}
                        className="w-full bg-black/40 border border-cream/20 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-cream/60" />
                        <span className="text-cream/90">{editedTask.estimated_hours}h</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-cream/70 text-sm mb-2">Actual Hours</label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={editedTask.actual_hours}
                      onChange={(e) => handleActualHoursChange(parseFloat(e.target.value) || 0)}
                      className="w-full bg-black/40 border border-cream/20 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                    />
                  </div>

                  {/* Progress Indicator */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-cream/70 text-sm">Progress</span>
                      <span className="text-cream/90 text-sm">
                        {editedTask.estimated_hours > 0 
                          ? Math.round((editedTask.actual_hours / editedTask.estimated_hours) * 100)
                          : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-black/40 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          editedTask.actual_hours > editedTask.estimated_hours 
                            ? 'bg-red-400' 
                            : 'bg-cream'
                        }`}
                        style={{ 
                          width: `${Math.min(
                            (editedTask.actual_hours / Math.max(editedTask.estimated_hours, 1)) * 100, 
                            100
                          )}%` 
                        }}
                      ></div>
                    </div>
                    {editedTask.actual_hours > editedTask.estimated_hours && (
                      <div className="flex items-center gap-1 mt-2 text-red-400 text-xs">
                        <AlertCircle size={12} />
                        <span>Over estimated time</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Task Meta */}
              <div className="bg-black/40 border border-cream/20 rounded-xl p-4">
                <h4 className="text-cream font-medium mb-4">Task Information</h4>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-cream/70">Task ID:</span>
                    <span className="text-cream/90">{editedTask._id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream/70">Last Updated:</span>
                    <span className="text-cream/90">
                      {new Date(editedTask.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream/70">Comments:</span>
                    <span className="text-cream/90">{editedTask.comments.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 p-6 border-t border-cream/20 flex-shrink-0">
          <button
            onClick={onClose}
            className="bg-gray/20 hover:bg-gray/30 text-cream border border-gray/40 hover:border-gray/60 px-6 py-2 rounded-xl font-medium transition-all duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSubmitting}
            className="bg-cream/20 hover:bg-cream/30 disabled:opacity-50 disabled:cursor-not-allowed text-cream border border-cream/40 hover:border-cream/60 px-6 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2"
          >
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
