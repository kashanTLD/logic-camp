import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ProjectPayload } from '../types/project';
import { projectApi } from '../services/projectApi';
import { customerApi } from '../services/customerApi';
import { serviceApi } from '../services/serviceApi';
import { apiClient } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import AddCustomerModal from './AddCustomerModal';
import FileUpload from './FileUpload';

import type { Customer } from '../types/customer';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface CreateProjectProps {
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

const CreateProject: React.FC<CreateProjectProps> = ({ 
  Layout, 
  basePath, 
  userName = "User"
}) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [managers, setManagers] = useState<User[]>([]);
  const [supportStaff, setSupportStaff] = useState<User[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [availableServices, setAvailableServices] = useState<string[]>([]);
  const [customService, setCustomService] = useState('');
  const [showCustomServiceInput, setShowCustomServiceInput] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const [formData, setFormData] = useState<ProjectPayload>({
    customer_id: '',
    manager_id: '',
    support_id: '',
    name: '',
    description: '',
    status: 'planning',
    services: [],
    total_amount: 0,
    sale_price: 0,
    monthly_recurring_amount: 0,
    end_date: undefined,
    priority: 'medium'
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoadingData(true);
        
        // Load customers, managers, support staff, and services in parallel
        const [customersRes, usersRes, servicesRes] = await Promise.all([
          customerApi.getCustomers({ limit: 100 }),
          apiClient.get('/admin/users?limit=100'),
          serviceApi.getAllServices().catch(() => ({ success: false, data: [] }))
        ]);

        if (customersRes.success && customersRes.data) {
          setCustomers(customersRes.data.customers || []);
        }

        if (usersRes.success && usersRes.data) {
          // Handle different possible response structures
          const users = (usersRes.data as any).users || usersRes.data || [];
          setManagers(users.filter((user: User) => 
            user.role === 'manager' || user.role === 'admin'
          ));
          setSupportStaff(users.filter((user: User) => 
            user.role === 'support' || user.role === 'admin'
          ));
        }

        // Load available services from database catalog
        if (servicesRes.success && servicesRes.data) {
          const serviceNames = (servicesRes.data as any[]).map((service: any) => service.service_name);
          setAvailableServices(serviceNames.sort());
        } else {
          // Set empty array if API fails
          setAvailableServices([]);
        }
      } catch (error: any) {
        console.error('Error loading initial data:', error);
        setError('Failed to load form data. Please refresh the page.');
      } finally {
        setLoadingData(false);
      }
    };

    loadInitialData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('amount') || name === 'total_amount' || name === 'sale_price' || name === 'monthly_recurring_amount' 
        ? parseFloat(value) || 0 
        : value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value ? new Date(value) : undefined
    }));
  };

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services?.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...(prev.services || []), service]
    }));
  };

  const handleAddCustomService = () => {
    if (customService.trim() && !formData.services?.includes(customService.trim())) {
      const newService = customService.trim();
      setFormData(prev => ({
        ...prev,
        services: [...(prev.services || []), newService]
      }));
      // Add to available services for future use
      if (!availableServices.includes(newService)) {
        setAvailableServices(prev => [...prev, newService].sort());
      }
      setCustomService('');
      setShowCustomServiceInput(false);
    }
  };

  const handleRemoveService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services?.filter(s => s !== service) || []
    }));
  };

  // File handling functions
  const handleFileUpload = (file: File) => {
    setUploadedFiles(prev => [...prev, file]);
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Project name is required';
    }

    if (!formData.customer_id) {
      errors.customer_id = 'Customer is required';
    }

    if (!formData.manager_id) {
      errors.manager_id = 'Manager is required';
    }

    if (!formData.support_id) {
      errors.support_id = 'Support staff is required';
    }

    if (formData.total_amount && formData.total_amount < 0) {
      errors.total_amount = 'Total amount must be positive';
    }

    if (formData.sale_price && formData.sale_price < 0) {
      errors.sale_price = 'Sale price must be positive';
    }

    if (formData.monthly_recurring_amount && formData.monthly_recurring_amount < 0) {
      errors.monthly_recurring_amount = 'Monthly recurring amount must be positive';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await projectApi.createProject(formData);
      
      if (response.success) {
        navigate(`${basePath}/projects`, { 
          state: { message: 'Project created successfully!' }
        });
      }
    } catch (error: any) {
      console.error('Error creating project:', error);
      setError(error.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(`${basePath}/projects`);
  };

  const handleCustomerAdded = (newCustomer: Customer) => {
    setCustomers(prev => [newCustomer, ...prev]);
    setFormData(prev => ({ ...prev, customer_id: newCustomer._id }));
    setShowAddCustomerModal(false);
  };

  const handleAddCustomerClick = () => {
    setShowAddCustomerModal(true);
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  if (loadingData) {
    return (
      <Layout
        title="Create Project"
        subtitle="Add a new project to the system"
        userName={userName}
        notificationCount={3}
        onNotificationClick={handleNotificationClick}
        onProfileClick={handleProfileClick}
      >
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title="Create Project"
      subtitle="Add a new project to the system"
      userName={userName}
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h4 className="text-sm font-semibold text-cream mb-2">Total Upsells</h4>
            <h1 className="text-3xl font-bold text-cream tracking-wide mb-2">Create New Project</h1>
            {error && (
              <p className="text-red-400 text-sm">⚠️ {error}</p>
            )}
          </div>
          <button
            onClick={handleCancel}
            className="bg-gray/20 hover:bg-gray/30 text-cream border border-gray/40 hover:border-gray/60 px-6 py-3 rounded-xl font-medium transition-all duration-200"
          >
            Cancel
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project Name */}
            <div className="md:col-span-2">
              <label className="block text-cream font-medium mb-2">
                Project Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all"
                placeholder="Enter project name"
              />
              {formErrors.name && (
                <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>
              )}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-cream/90 font-medium mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all resize-none"
                placeholder="Enter project description"
              />
            </div>

            {/* Customer */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-cream/90 font-medium">
                  Customer *
                </label>
                <button
                  type="button"
                  onClick={handleAddCustomerClick}

                  
                >
                  <span className="text-cream">+</span>
                  Add Customer
                </button>
              </div>
              <select
                name="customer_id"
                value={formData.customer_id}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              >
                <option value="">Select a customer</option>
                {customers.map(customer => (
                  <option key={customer._id} value={customer._id}>
                    {customer.company_name || customer.name || customer.email}
                  </option>
                ))}
              </select>
              {formErrors.customer_id && (
                <p className="text-red-400 text-sm mt-1">{formErrors.customer_id}</p>
              )}
            </div>

            {/* Manager */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Project Manager *
              </label>
              <select
                name="manager_id"
                value={formData.manager_id}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              >
                <option value="">Select a manager</option>
                {managers.map(manager => (
                  <option key={manager._id} value={manager._id}>
                    {manager.name} ({manager.role})
                  </option>
                ))}
              </select>
              {formErrors.manager_id && (
                <p className="text-red-400 text-sm mt-1">{formErrors.manager_id}</p>
              )}
            </div>

            {/* Support Staff */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Support Staff *
              </label>
              <select
                name="support_id"
                value={formData.support_id}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              >
                <option value="">Select support staff</option>
                {supportStaff.map(staff => (
                  <option key={staff._id} value={staff._id}>
                    {staff.name} ({staff.role})
                  </option>
                ))}
              </select>
              {formErrors.support_id && (
                <p className="text-red-400 text-sm mt-1">{formErrors.support_id}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              >
                <option value="planning">Planning</option>
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            {/* Total Amount */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Total Amount ($)
              </label>
              <input
                type="number"
                name="total_amount"
                value={formData.total_amount || ''}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all"
                placeholder="0.00"
              />
              {formErrors.total_amount && (
                <p className="text-red-400 text-sm mt-1">{formErrors.total_amount}</p>
              )}
            </div>

            {/* Sale Price */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Sale Price ($)
              </label>
              <input
                type="number"
                name="sale_price"
                value={formData.sale_price || ''}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all"
                placeholder="0.00"
              />
              {formErrors.sale_price && (
                <p className="text-red-400 text-sm mt-1">{formErrors.sale_price}</p>
              )}
            </div>

            {/* Monthly Recurring Amount */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                Monthly Recurring ($)
              </label>
              <input
                type="number"
                name="monthly_recurring_amount"
                value={formData.monthly_recurring_amount || ''}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all"
                placeholder="0.00"
              />
              {formErrors.monthly_recurring_amount && (
                <p className="text-red-400 text-sm mt-1">{formErrors.monthly_recurring_amount}</p>
              )}
            </div>

            {/* End Date */}
            <div>
              <label className="block text-cream/90 font-medium mb-2">
                End Date
              </label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date ? formData.end_date.toISOString().split('T')[0] : ''}
                onChange={handleDateChange}
                className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-cream focus:ring-2 focus:ring-cream focus:outline-none transition-all"
              />
            </div>

            {/* Services */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-cream/90 font-medium">
                  Services
                </label>
                <button
                  type="button"
                  onClick={() => setShowCustomServiceInput(!showCustomServiceInput)}
                  className="bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 hover:border-cream/60 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1"
                >
                  <span className="text-cream">+</span>
                  Add Custom Service
                </button>
              </div>
              
              {/* Custom Service Input */}
              {showCustomServiceInput && (
                <div className="mb-4 p-4 bg-black/20 border border-gray/30 rounded-xl">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customService}
                      onChange={(e) => setCustomService(e.target.value)}
                      placeholder="Enter custom service name"
                      className="flex-1 bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none transition-all text-sm"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddCustomService()}
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomService}
                      disabled={!customService.trim()}
                      className="bg-cream hover:bg-cream/80 text-black px-4 py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCustomServiceInput(false);
                        setCustomService('');
                      }}
                      className="bg-gray/20 hover:bg-gray/30 text-cream px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              
              {/* Selected Services Display */}
              {formData.services && formData.services.length > 0 && (
                <div className="mb-4">
                  <p className="text-cream/70 text-sm mb-2">Selected Services:</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.services.map(service => (
                      <span
                        key={service}
                        className="inline-flex items-center gap-1 bg-cream/20 text-cream border border-cream/40 px-3 py-1 rounded-full text-sm"
                      >
                        {service}
                        <button
                          type="button"
                          onClick={() => handleRemoveService(service)}
                          className="ml-1 text-cream hover:text-cream/80 transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Available Services Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {availableServices.map(service => (
                  <label key={service} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.services?.includes(service) || false}
                      onChange={() => handleServiceChange(service)}
                      className="w-4 h-4 text-cream bg-black/40 border-gray/30 rounded focus:ring-cream focus:ring-2"
                    />
                    <span className="text-cream/80 text-sm">{service}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* File Upload Section */}
          <div className="bg-black/40 border border-gray/30 rounded-xl p-6">
            <h3 className="text-cream/90 font-medium mb-4">Project Files</h3>
            
            <div className="mb-4">
              <FileUpload
                title="Upload Project Files"
                onFileSelect={handleFileUpload}
              />
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-cream/80 text-sm font-medium">Uploaded Files ({uploadedFiles.length})</h4>
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-black/30 border border-gray/30 rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-cream/20 rounded-lg flex items-center justify-center">
                          <span className="text-cream text-xs font-medium">
                            {file.name.split('.').pop()?.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-cream/90 text-sm font-medium">{file.name}</p>
                          <p className="text-cream/60 text-xs">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(index)}
                        className="text-red-400 hover:text-red-300 transition-colors p-1"
                      >
                        <span className="text-lg">×</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray/30">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray/20 hover:bg-gray/30 text-cream border border-gray/40 hover:border-gray/60 px-6 py-3 rounded-xl font-medium transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className=" text-cream font-medium px-6 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <LoadingSpinner size="sm" />
                  Creating...
                </>
              ) : (
                'Create Project'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Add Customer Modal */}
      <AddCustomerModal
        isOpen={showAddCustomerModal}
        onClose={() => setShowAddCustomerModal(false)}
        onCustomerAdded={handleCustomerAdded}
      />
    </Layout>
  );
};

export default CreateProject;
