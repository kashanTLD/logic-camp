import React, { useState, useEffect } from "react";
import { X, Save, Building, Mail, Phone, User, Edit } from "lucide-react";

// Customer interface
interface Customer {
  _id: string;
  name: string;
  company_name?: string;
  email?: string;
  phone_number?: string;
  status: 'active' | 'inactive' | 'potential';
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

// Customer form data interface
interface CustomerFormData {
  name: string;
  company_name: string;
  email: string;
  phone_number: string;
  status: 'active' | 'inactive' | 'potential';
  notes: string;
}

// Modal props interface
interface EditCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customerId: string, customerData: CustomerFormData) => void;
  customer: Customer | null;
}

const EditCustomerModal: React.FC<EditCustomerModalProps> = ({
  isOpen,
  onClose,
  onSave,
  customer
}) => {
  // Form state
  const [formData, setFormData] = useState<CustomerFormData>({
    name: "",
    company_name: "",
    email: "",
    phone_number: "",
    status: "potential",
    notes: ""
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CustomerFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update form data when customer changes
  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || "",
        company_name: customer.company_name || "",
        email: customer.email || "",
        phone_number: customer.phone_number || "",
        status: customer.status,
        notes: customer.notes || ""
      });
    }
  }, [customer]);

  // Handle input changes
  const handleInputChange = (field: keyof CustomerFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CustomerFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Customer name is required";
    } else if (formData.name.length > 100) {
      newErrors.name = "Name cannot exceed 100 characters";
    }

    if (formData.company_name && formData.company_name.length > 100) {
      newErrors.company_name = "Company name cannot exceed 100 characters";
    }

    if (formData.email) {
      const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    if (formData.phone_number) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(formData.phone_number.replace(/[\s\-\(\)]/g, ''))) {
        newErrors.phone_number = "Please enter a valid phone number";
      }
    }

    if (formData.notes && formData.notes.length > 1000) {
      newErrors.notes = "Notes cannot exceed 1000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customer || !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Clean phone number
      const cleanedData = {
        ...formData,
        phone_number: formData.phone_number.replace(/[\s\-\(\)]/g, ''),
        email: formData.email.toLowerCase().trim(),
        name: formData.name.trim(),
        company_name: formData.company_name.trim(),
        notes: formData.notes.trim()
      };
      
      await onSave(customer._id, cleanedData);
      handleClose();
    } catch (error) {
      console.error('Error updating customer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle modal close
  const handleClose = () => {
    setFormData({
      name: "",
      company_name: "",
      email: "",
      phone_number: "",
      status: "potential",
      notes: ""
    });
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen || !customer) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-black/95 border border-gray/40 rounded-xl w-full max-w-2xl h-[600px] overflow-hidden backdrop-blur-md flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray/30">
          <h2 className="text-xl font-semibold text-parrot flex items-center gap-2">
            <Edit className="text-parrot" size={20} />
            Edit Customer
          </h2>
          <button
            onClick={handleClose}
            className="text-white/50 hover:text-white transition-colors p-1"
            disabled={isSubmitting}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto chat-scrollbar">
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Customer Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all ${
                  errors.name ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter customer name"
                disabled={isSubmitting}
              />
            </div>
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Company Name
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                value={formData.company_name}
                onChange={(e) => handleInputChange('company_name', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all ${
                  errors.company_name ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter company name"
                disabled={isSubmitting}
              />
            </div>
            {errors.company_name && <p className="text-red-400 text-sm mt-1">{errors.company_name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all ${
                  errors.email ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter email address"
                disabled={isSubmitting}
              />
            </div>
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
              <input
                type="tel"
                value={formData.phone_number}
                onChange={(e) => handleInputChange('phone_number', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all ${
                  errors.phone_number ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="Enter phone number (e.g., +92-300-1234567)"
                disabled={isSubmitting}
              />
            </div>
            {errors.phone_number && <p className="text-red-400 text-sm mt-1">{errors.phone_number}</p>}
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleInputChange('status', e.target.value as 'active' | 'inactive' | 'potential')}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all"
              disabled={isSubmitting}
            >
              <option value="potential">Potential</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot/50 focus:border-parrot/50 focus:outline-none transition-all resize-none ${
                errors.notes ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Add any notes about this customer..."
              disabled={isSubmitting}
            />
            {errors.notes && <p className="text-red-400 text-sm mt-1">{errors.notes}</p>}
            <p className="text-white/50 text-xs mt-1">{formData.notes.length}/1000 characters</p>
          </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray/30 bg-black/95 shrink-0">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-white/70 hover:text-white transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-parrot hover:bg-parrot/90 text-white/70 px-6 py-3 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px] shadow-lg"
          >
            <Save size={16} />
            {isSubmitting ? 'Updating...' : 'Update Customer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCustomerModal;
