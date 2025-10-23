import React, { useState, useEffect } from "react";
import { X, Send } from "lucide-react";

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateTask: (taskId: string, taskData: EditTaskData) => void;
  task: Task | null;
}

interface Task {
  _id: string;
  title: string;
  description: string;
  goal: string;
  status: 'pending' | 'in_progress' | 'completed';
  created_at: Date;
  updated_at: Date;
  duration?: string;
  comments?: Comment[];
}

interface Comment {
  _id: string;
  text: string;
  author: string;
  created_at: Date;
}

interface EditTaskData {
  description: string;
  duration: string;
  status: 'pending' | 'in_progress' | 'completed';
  comments: Comment[];
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, onUpdateTask, task }) => {
  const [formData, setFormData] = useState<EditTaskData>({
    description: '',
    duration: '',
    status: 'pending',
    comments: []
  });

  const [newComment, setNewComment] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof EditTaskData, string>>>({});

  // Initialize form data when task changes
  useEffect(() => {
    if (task) {
      setFormData({
        description: task.description || '',
        duration: task.duration || '',
        status: task.status,
        comments: task.comments || []
      });
    }
  }, [task]);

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

    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !task) {
      return;
    }

    onUpdateTask(task._id, formData);
    onClose();
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      _id: Date.now().toString(),
      text: newComment,
      author: "Current User", // In real app, get from auth context
      created_at: new Date()
    };

    setFormData(prev => ({
      ...prev,
      comments: [...prev.comments, comment]
    }));
    setNewComment('');
  };

  const handleClose = () => {
    // Reset form when closing
    setFormData({
      description: '',
      duration: '',
      status: 'pending',
      comments: []
    });
    setNewComment('');
    setErrors({});
    onClose();
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" style={{ fontFamily: 'var(--font-Poppins)' }}>
      <div className="bg-black/40 border border-gray/40 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto chat-scrollbar backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray/40">
          <div className="flex items-center gap-3">
            <span className="text-parrot text-sm">← goal 1</span>
            <h2 className="text-white text-lg font-medium">task Edit Screen</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Task Title */}
        <div className="px-6 py-4 border-b border-gray/40">
          <h3 className="text-parrot text-lg font-medium">task 1</h3>
          <p className="text-white/70 text-sm">{task.title}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Description */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none ${
                errors.description ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Enter task description..."
            />
            {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
          </div>

          {/* Duration and Status Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Duration</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                placeholder="e.g., 2 hours, 3 days"
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                  errors.duration ? 'border-red-500' : 'border-gray/30'
                }`}
              />
              {errors.duration && <p className="text-red-400 text-sm mt-1">{errors.duration}</p>}
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value as 'pending' | 'in_progress' | 'completed')}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-black/20 border border-gray/30 rounded-xl p-4">
            <h4 className="text-white text-sm font-medium mb-4">Comments</h4>
            
            {/* Existing Comments */}
            <div className="space-y-3 mb-4 max-h-40 overflow-y-auto chat-scrollbar">
              {formData.comments.map((comment) => (
                <div key={comment._id} className="bg-black/40 border border-gray/30 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/80 text-xs font-medium">{comment.author}</span>
                    <span className="text-white/50 text-xs">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-white/90 text-sm">{comment.text}</p>
                </div>
              ))}
              {formData.comments.length === 0 && (
                <p className="text-white/50 text-sm text-center py-4">No comments yet</p>
              )}
            </div>

            {/* Add New Comment */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="add new comment"
                className="flex-1 bg-black/40 border border-gray/30 rounded-xl px-4 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <button
                type="button"
                onClick={handleAddComment}
                className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors flex items-center gap-2"
              >
                <Send size={16} />
                Send
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 text-white/70 hover:text-white border border-gray/30 rounded-xl hover:bg-gray/20 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-parrot hover:bg-parrot/90 text-black font-medium rounded-xl transition-all"
            >
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
