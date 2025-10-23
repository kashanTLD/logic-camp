import React, { useState } from "react";
import { X } from "lucide-react";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: NewTaskData) => void;
}

interface NewTaskData {
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  description: string;
  created_at: string;
  assigned_to: string;
  assigned_by: string;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAddTask }) => {
  const [formData, setFormData] = useState<NewTaskData>({
    title: '',
    status: 'pending',
    description: '',
    created_at: new Date().toISOString().split('T')[0],
    assigned_to: '',
    assigned_by: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof NewTaskData, string>>>({});

  const handleInputChange = (field: keyof NewTaskData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof NewTaskData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.assigned_to.trim()) {
      newErrors.assigned_to = 'Assigned to is required';
    }

    if (!formData.assigned_by.trim()) {
      newErrors.assigned_by = 'Assigned by is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onAddTask(formData);
    
    // Reset form
    setFormData({
      title: '',
      status: 'pending',
      description: '',
      created_at: new Date().toISOString().split('T')[0],
      assigned_to: '',
      assigned_by: ''
    });
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    // Reset form when closing
    setFormData({
      title: '',
      status: 'pending',
      description: '',
      created_at: new Date().toISOString().split('T')[0],
      assigned_to: '',
      assigned_by: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" style={{ fontFamily: 'var(--font-Poppins)' }}>
      <div className="bg-black/40 border border-gray/40 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto chat-scrollbar backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray/40">
          <div className="flex items-center gap-3">
            <span className="text-parrot text-sm">← goal 1</span>
            <h2 className="text-white text-lg font-medium">add task screen</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title and Status Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="title"
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                  errors.title ? 'border-red-500' : 'border-gray/30'
                }`}
              />
              {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
            </div>
            <div>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value as 'pending' | 'in_progress' | 'completed')}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              >
                <option value="pending">pending</option>
                <option value="in_progress">in progress</option>
                <option value="completed">completed</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="description"
              rows={4}
              className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none ${
                errors.description ? 'border-red-500' : 'border-gray/30'
              }`}
            />
            {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
          </div>

          {/* Created At, Assigned To, Assigned By Row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <input
                type="date"
                value={formData.created_at}
                onChange={(e) => handleInputChange('created_at', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              />
            </div>
            <div>
              <input
                type="text"
                value={formData.assigned_to}
                onChange={(e) => handleInputChange('assigned_to', e.target.value)}
                placeholder="assigned to"
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                  errors.assigned_to ? 'border-red-500' : 'border-gray/30'
                }`}
              />
              {errors.assigned_to && <p className="text-red-400 text-sm mt-1">{errors.assigned_to}</p>}
            </div>
            <div>
              <input
                type="text"
                value={formData.assigned_by}
                onChange={(e) => handleInputChange('assigned_by', e.target.value)}
                placeholder="assigned by"
                className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                  errors.assigned_by ? 'border-red-500' : 'border-gray/30'
                }`}
              />
              {errors.assigned_by && <p className="text-red-400 text-sm mt-1">{errors.assigned_by}</p>}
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
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
