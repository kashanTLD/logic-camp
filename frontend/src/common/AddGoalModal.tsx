import React, { useState } from "react";
import { X, Save, Upload, File } from "lucide-react";
import FileUpload from "./FileUpload";

// Goal form data interface
interface GoalFormData {
  title: string;
  description: string;
  create_date: string;
  end_date: string;
  files?: File[];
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
    end_date: "",
    files: []
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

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
        end_date: "",
        files: []
      });
      setUploadedFiles([]);
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error saving goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle file upload
  const handleFileUpload = (files: File[]) => {
    setUploadedFiles(prev => [...prev, ...files]);
    setFormData(prev => ({ ...prev, files: [...(prev.files || []), ...files] }));
  };

  // Remove uploaded file
  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
    setFormData(prev => ({ ...prev, files: newFiles }));
  };

  // Handle close
  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        title: "",
        description: "",
        create_date: "",
        end_date: "",
        files: []
      });
      setUploadedFiles([]);
      setErrors({});
      onClose();
    }
  };

  // Don't render if not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-linear-to-br from-black/90 via-green/40 to-black/90 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-8 w-full max-w-lg backdrop-blur-md">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="flex items-center gap-2 text-pink hover:text-pink/80 transition-colors text-sm mb-4"
          >
            <span>← project 1</span>
          </button>
          <h2 className="text-xl font-bold text-cream mb-2">create new goal</h2>
          <div className="bg-linear-to-r from-green/40 to-pink/40 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg p-6 border border-cream/20">
            <h3 className="text-lg font-bold text-cream mb-6">Modal</h3>
            <h4 className="text-xl font-bold text-cream mb-6">Create new Goal</h4>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className={`w-full bg-black/60 border rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg px-4 py-4 text-cream placeholder-cream/50 focus:ring-2 focus:ring-green focus:outline-none transition-all ${
                    errors.title ? 'border-red-500' : 'border-cream/30'
                  }`}
                  placeholder="title"
                  disabled={isSubmitting}
                />
                {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
              </div>

              {/* Description */}
              <div>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={`w-full bg-black/60 border rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg px-4 py-4 text-cream placeholder-cream/50 focus:ring-2 focus:ring-green focus:outline-none transition-all resize-none ${
                    errors.description ? 'border-red-500' : 'border-cream/30'
                  }`}
                  placeholder="description"
                  rows={4}
                  disabled={isSubmitting}
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
              </div>


              {/* Files Section */}
              <div>
                <div className="bg-black/60 border border-cream/30 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg px-4 py-4 min-h-[80px] flex items-center justify-center">
                  <div className="text-center">
                    <input
                      type="file"
                      multiple
                      onChange={(e) => {
                        if (e.target.files) {
                          handleFileUpload(Array.from(e.target.files));
                        }
                      }}
                      className="hidden"
                      id="file-upload"
                      disabled={isSubmitting}
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer text-cream/70 hover:text-cream transition-colors"
                    >
                      <Upload size={24} className="mx-auto mb-2" />
                      <span className="text-sm">files</span>
                    </label>
                  </div>
                </div>
                
                {/* Display uploaded files */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-black/40 border border-cream/20 rounded-lg px-3 py-2">
                        <div className="flex items-center gap-2">
                          <File size={16} className="text-cream/70" />
                          <span className="text-cream/90 text-sm">{file.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </form>
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-black/60 hover:bg-black/80 text-cream border border-cream/30 px-8 py-3 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg font-medium transition-all duration-200"
          >
            {isSubmitting ? 'Creating...' : 'submit'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddGoalModal;
