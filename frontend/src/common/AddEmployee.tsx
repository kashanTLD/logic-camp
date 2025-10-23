import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, User, Mail, Phone, Building, UserCheck } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

// Form data interface based on User model
interface EmployeeFormData {
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'support' | 'tech' | 'manager';
  phone_number: string;
  department: string;
  designation: string;
  is_active: boolean;
}

interface AddEmployeeProps {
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
  userRole?: string;
}

const AddEmployee: React.FC<AddEmployeeProps> = ({ 
  Layout, 
  basePath, 
  userName = "User"
}) => {
  const navigate = useNavigate();
  
  // Form state based on User model
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: '',
    email: '',
    role: 'tech',
    phone_number: '',
    department: '',
    designation: '',
    is_active: true
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EmployeeFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof EmployeeFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Validate form based on User model requirements
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EmployeeFormData, string>> = {};

    // Required fields validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^\+?[\d\s\-\(\)]+$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Please enter a valid phone number';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    if (!formData.designation.trim()) {
      newErrors.designation = 'Designation is required';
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

    try {
      setIsSubmitting(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Employee data to submit:', formData);
      
      // Navigate back to users list
      navigate(`${basePath}/users`, { 
        state: { message: 'Employee added successfully!' }
      });
    } catch (error) {
      console.error('Error adding employee:', error);
      alert('Failed to add employee. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate(`${basePath}/users`);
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
      title="Add Employee"
      subtitle="Add a new team member to the system"
      userName={userName}
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="bg-gray/20 hover:bg-gray/30 text-white border border-gray/40 hover:border-gray/60 p-3 rounded-xl transition-all duration-200"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-parrot tracking-wide">Add New Employee</h1>
            <p className="text-white/60 mt-1">Fill in the details to add a new team member</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="md:col-span-2">
              <label className="block text-white/90 font-medium mb-2">
                <User size={16} className="inline mr-2" />
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                placeholder="Enter employee's full name"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-white/90 font-medium mb-2">
                <Mail size={16} className="inline mr-2" />
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                placeholder="employee@logiccamp.com"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-white/90 font-medium mb-2">
                <Phone size={16} className="inline mr-2" />
                Phone Number *
              </label>
              <input
                type="tel"
                value={formData.phone_number}
                onChange={(e) => handleInputChange('phone_number', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                placeholder="+92-XXX-XXXXXXX"
              />
              {errors.phone_number && (
                <p className="text-red-400 text-sm mt-1">{errors.phone_number}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-white/90 font-medium mb-2">
                <UserCheck size={16} className="inline mr-2" />
                Role *
              </label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              >
                <option value="tech">Tech</option>
                <option value="manager">Manager</option>
                <option value="sales">Sales</option>
                <option value="support">Support</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block text-white/90 font-medium mb-2">
                <Building size={16} className="inline mr-2" />
                Department *
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                placeholder="e.g., Technology, Sales, Support"
              />
              {errors.department && (
                <p className="text-red-400 text-sm mt-1">{errors.department}</p>
              )}
            </div>

            {/* Designation */}
            <div>
              <label className="block text-white/90 font-medium mb-2">
                Designation *
              </label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => handleInputChange('designation', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                placeholder="e.g., Senior Developer, Project Manager"
              />
              {errors.designation && (
                <p className="text-red-400 text-sm mt-1">{errors.designation}</p>
              )}
            </div>

            {/* Status */}
            <div className="md:col-span-2">
              <label className="block text-white/90 font-medium mb-2">
                Account Status
              </label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={() => handleInputChange('is_active', true)}
                    className="w-4 h-4 text-parrot bg-black/40 border-gray/30 focus:ring-parrot focus:ring-2"
                  />
                  <span className="text-green-300">Active</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="is_active"
                    checked={!formData.is_active}
                    onChange={() => handleInputChange('is_active', false)}
                    className="w-4 h-4 text-parrot bg-black/40 border-gray/30 focus:ring-parrot focus:ring-2"
                  />
                  <span className="text-red-300">Inactive</span>
                </label>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray/30">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray/20 hover:bg-gray/30 text-white border border-gray/40 hover:border-gray/60 px-6 py-3 rounded-xl font-medium transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-parrot hover:bg-parrot/80 text-white
               font-medium px-6 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <LoadingSpinner size="sm" />
                  Adding Employee...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Add Employee
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default AddEmployee;
