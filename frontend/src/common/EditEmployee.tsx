import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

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

interface EditEmployeeProps {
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

const EditEmployee: React.FC<EditEmployeeProps> = ({ 
  Layout, 
  basePath, 
  userName = "User" 
}) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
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
  const [isLoading, setIsLoading] = useState(true);

  // Load employee data on component mount
  useEffect(() => {
    const loadEmployeeData = async () => {
      try {
        // Simulate API call to fetch employee data
        // In real app, you would fetch from your backend API
        const mockEmployeeData = {
          '1': {
            name: 'John Smith',
            email: 'john.smith@logiccamp.com',
            role: 'manager' as const,
            phone_number: '+92-321-1234567',
            department: 'Operations',
            designation: 'Project Manager',
            is_active: true
          },
          '2': {
            name: 'Sarah Johnson',
            email: 'sarah.johnson@logiccamp.com',
            role: 'tech' as const,
            phone_number: '+92-302-2345678',
            department: 'Technology',
            designation: 'Senior Developer',
            is_active: true
          },
          '3': {
            name: 'Mike Chen',
            email: 'mike.chen@logiccamp.com',
            role: 'tech' as const,
            phone_number: '+92-333-3456789',
            department: 'Technology',
            designation: 'Full Stack Developer',
            is_active: true
          },
          '4': {
            name: 'Emily Davis',
            email: 'emily.davis@logiccamp.com',
            role: 'support' as const,
            phone_number: '+92-345-4567890',
            department: 'Customer Success',
            designation: 'Customer Support Lead',
            is_active: true
          },
          '5': {
            name: 'David Brown',
            email: 'david.brown@logiccamp.com',
            role: 'tech' as const,
            phone_number: '+92-333-5678901',
            department: 'Design',
            designation: 'UI/UX Designer',
            is_active: false
          },
          '6': {
            name: 'Lisa Anderson',
            email: 'lisa.anderson@logiccamp.com',
            role: 'admin' as const,
            phone_number: '+92-311-6789012',
            department: 'IT',
            designation: 'System Administrator',
            is_active: true
          }
        };

        const employeeData = mockEmployeeData[id as keyof typeof mockEmployeeData];
        
        if (employeeData) {
          setFormData(employeeData);
        } else {
          console.error('Employee not found');
          navigate(`${basePath}/users`);
        }
      } catch (error) {
        console.error('Error loading employee data:', error);
        navigate(`${basePath}/users`);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadEmployeeData();
    } else {
      navigate(`${basePath}/users`);
    }
  }, [id, navigate, basePath]);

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
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    // Optional field validations
    if (formData.phone_number && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Please enter a valid phone number';
    }

    if (formData.department && formData.department.length > 50) {
      newErrors.department = 'Department cannot exceed 50 characters';
    }

    if (formData.designation && formData.designation.length > 50) {
      newErrors.designation = 'Designation cannot exceed 50 characters';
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
      // Here you would typically send data to your backend API
      console.log('Updating employee:', { id, ...formData });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to users list on success
      navigate(`${basePath}/users`);
    } catch (error) {
      console.error('Error updating employee:', error);
      // Handle error (show toast, etc.)
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate(`${basePath}/users`);
  };

  const handleNotificationClick = () => {
    console.log('Notification clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  if (isLoading) {
    return (
      <Layout
        title="Edit Employee"
        subtitle="Update employee information"
        userName={userName}
        notificationCount={3}
        onNotificationClick={handleNotificationClick}
        onProfileClick={handleProfileClick}
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-parrot mx-auto mb-4"></div>
            <p className="text-white/70">Loading employee data...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Edit Employee"
      subtitle="Update employee information"
      userName={userName}
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={handleCancel}
          className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors mb-4"
        >
          <ArrowLeft size={20} />
          <span>← employees</span>
        </button>
        
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-parrot">Employee Edit Page</h1>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200"
          >
            <Save size={18} />
            {isSubmitting ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <div className="grid grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-white/70 text-sm mb-2">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.name ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Enter full name"
              maxLength={100}
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-white/70 text-sm mb-2">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value.toLowerCase())}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.email ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="Enter email address"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Role */}
          <div>
            <label className="block text-white/70 text-sm mb-2">
              Role <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.role}
              onChange={(e) => handleInputChange('role', e.target.value as any)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.role ? 'border-red-500' : 'border-gray/30'
              }`}
            >
              <option value="tech">Tech</option>
              <option value="sales">Sales</option>
              <option value="support">Support</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Phone Number</label>
            <input
              type="tel"
              value={formData.phone_number}
              onChange={(e) => handleInputChange('phone_number', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.phone_number ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="+92-321-1234567"
            />
            {errors.phone_number && <p className="text-red-400 text-sm mt-1">{errors.phone_number}</p>}
          </div>

          {/* Department */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Department</label>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => handleInputChange('department', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.department ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="e.g., Technology, Sales, Support"
              maxLength={50}
            />
            {errors.department && <p className="text-red-400 text-sm mt-1">{errors.department}</p>}
          </div>

          {/* Designation */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Designation</label>
            <input
              type="text"
              value={formData.designation}
              onChange={(e) => handleInputChange('designation', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all ${
                errors.designation ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="e.g., Senior Developer, Sales Executive"
              maxLength={50}
            />
            {errors.designation && <p className="text-red-400 text-sm mt-1">{errors.designation}</p>}
          </div>

          {/* Status */}
          <div className="col-span-2">
            <label className="block text-white/70 text-sm mb-2">Status</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  checked={formData.is_active === true}
                  onChange={() => handleInputChange('is_active', true)}
                  className="text-parrot focus:ring-parrot"
                />
                <span className="text-white/90">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  checked={formData.is_active === false}
                  onChange={() => handleInputChange('is_active', false)}
                  className="text-parrot focus:ring-parrot"
                />
                <span className="text-white/90">Inactive</span>
              </label>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray/30">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 bg-gray/20 text-white/70 border border-gray/40 rounded-xl font-medium hover:bg-gray/30 hover:text-white transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-parrot hover:bg-parrot/90 disabled:bg-parrot/50 text-white rounded-xl font-medium transition-all duration-200 flex items-center gap-2"
          >
            <Save size={18} />
            {isSubmitting ? 'Updating Employee...' : 'Update Employee'}
          </button>
        </div>
      </form>
    </Layout>
  );
};

export default EditEmployee;
