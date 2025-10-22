import React, { useState } from "react";
import { X, Save } from "lucide-react";

// Goal form data interface
interface GoalFormData {
  title: string;
  description: string;
  create_date: string;
  end_date: string;
}

// Modal props interface
interface AddGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goalData: GoalFormData) => void;
  projectName?: string;
}

const AddGoalModal: React.FC<AddGoalModalProps> = ({
  isOpen,
  onClose,
  onSave,
  projectName = "Project"
}) => {
  // Form state
  const [formData, setFormData] = useState<GoalFormData>({
    title: "",
    description: "",
    create_date: "",
    end_date: ""
  });

  const [errors, setErrors] = useState<Partial<Record<keyof GoalFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof GoalFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof GoalFormData, string>> = {};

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
      // Reset form after successful save
      setFormData({
        title: "",
        description: "",
        create_date: "",
        end_date: ""
      });
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error saving goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle close
  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        title: "",
        description: "",
        create_date: "",
        end_date: ""
      });
      setErrors({});
      onClose();
    }
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-black/90 border border-gray/40 rounded-2xl p-6 w-full max-w-md backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <button
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors text-sm"
            >
              <span>← {projectName}</span>
            </button>
            <h2 className="text-xl font-bold text-white mt-2">Create new Goal</h2>
            <p className="text-white/60 text-sm">Modal</p>
          </div>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.title ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Enter goal title"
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
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none ${
                errors.description ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Enter goal description"
              rows={3}
              disabled={isSubmitting}
            />
            {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
          </div>


          {/* Create Date */}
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

          {/* End Date */}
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

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-gray/20 text-white/70 border border-gray/40 rounded-lg font-medium hover:bg-gray/30 hover:text-white transition-all duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-black rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Save size={16} />
              {isSubmitting ? 'Creating...' : 'Create Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddGoalModal;
