import React, { useState, useEffect, useRef } from "react";
import SupportLayout from "../SupportLayout";
import { Search, Plus, ChevronDown, X, Save } from "lucide-react";
import type { Recurring, RecurringPayload } from "../../../types/recurring";

const SupportRecurring: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openStatusDropdown, setOpenStatusDropdown] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle status change
  const handleStatusChange = (itemId: string, newStatus: 'active' | 'paused' | 'cancelled') => {
    setRecurringData(prevData => 
      prevData.map(item => 
        item._id === itemId ? { ...item, status: newStatus } : item
      )
    );
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenStatusDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Mock recurring data based on the reference image structure
  const [recurringData, setRecurringData] = useState<Recurring[]>([
    {
      _id: "1",
      project_id: "proj_001",
      customer_id: "cust_001",
      customer_name: "ABC Corp",
      plan_name: "Premium Support Plan",
      amount: 500,
      frequency: "monthly",
      status: "active",
      start_date: new Date('2024-01-15'),
      next_billing_date: new Date('2024-11-12'),
      billing_day: 12,
      auto_renew: true,
      payment_method: "Credit Card",
      project_name: "E-commerce Platform",
      created_at: new Date('2024-01-15'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: "2",
      project_id: "proj_002",
      customer_id: "cust_002",
      customer_name: "XYZ Ltd",
      plan_name: "Basic Maintenance",
      amount: 200,
      frequency: "monthly",
      status: "active",
      start_date: new Date('2024-02-01'),
      next_billing_date: new Date('2024-11-15'),
      billing_day: 15,
      auto_renew: true,
      payment_method: "Bank Transfer",
      project_name: "Corporate Website",
      created_at: new Date('2024-02-01'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: "3",
      project_id: "proj_003",
      customer_id: "cust_003",
      customer_name: "Tech Solutions",
      plan_name: "Enterprise Support",
      amount: 1000,
      frequency: "monthly",
      status: "paused",
      start_date: new Date('2024-03-01'),
      next_billing_date: new Date('2024-11-20'),
      billing_day: 20,
      auto_renew: false,
      payment_method: "PayPal",
      project_name: "E-learning Platform",
      created_at: new Date('2024-03-01'),
      updated_at: new Date('2024-10-22')
    },
    {
      _id: "4",
      project_id: "proj_004",
      customer_id: "cust_004",
      customer_name: "StartupCo",
      plan_name: "Starter Plan",
      amount: 150,
      frequency: "monthly",
      status: "cancelled",
      start_date: new Date('2024-04-01'),
      next_billing_date: new Date('2024-11-01'),
      billing_day: 1,
      auto_renew: false,
      payment_method: "Credit Card",
      project_name: "Portfolio Website",
      created_at: new Date('2024-04-01'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: "5",
      project_id: "proj_005",
      customer_id: "cust_005",
      customer_name: "Enterprise Corp",
      plan_name: "Premium Plus",
      amount: 750,
      frequency: "quarterly",
      status: "active",
      start_date: new Date('2024-05-01'),
      next_billing_date: new Date('2024-11-01'),
      billing_day: 1,
      auto_renew: true,
      payment_method: "Wire Transfer",
      project_name: "CRM System",
      created_at: new Date('2024-05-01'),
      updated_at: new Date('2024-10-25')
    }
  ]);

  // Calculate stats from actual data
  const stats = {
    totalRecurringAmount: recurringData.filter(item => item.status === 'active').reduce((sum, item) => sum + item.amount, 0),
    activeRecurringDeals: recurringData.filter(item => item.status === 'active').length,
    averageDealValue: Math.round(recurringData.reduce((sum, item) => sum + item.amount, 0) / recurringData.length),
    churnRate: Math.round((recurringData.filter(item => item.status === 'cancelled').length / recurringData.length) * 100 * 10) / 10
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'paused': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  // Filter data based on search
  const filteredData = recurringData.filter(item =>
    item.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.plan_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.frequency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle adding new recurring
  const handleAddRecurring = (newRecurring: RecurringPayload) => {
    const recurring: Recurring = {
      _id: `recurring_${Date.now()}`,
      ...newRecurring,
      customer_name: mockCustomers.find(c => c._id === newRecurring.customer_id)?.name || 'Unknown Customer',
      project_name: mockProjects.find(p => p._id === newRecurring.project_id)?.name || 'Unknown Project',
      next_billing_date: calculateNextBillingDate(newRecurring.start_date, newRecurring.frequency, newRecurring.billing_day),
      created_at: new Date(),
      updated_at: new Date()
    };
    
    setRecurringData(prevData => [...prevData, recurring]);
    setShowAddModal(false);
  };

  // Calculate next billing date
  const calculateNextBillingDate = (startDate: Date, frequency: string, billingDay: number): Date => {
    const nextDate = new Date(startDate);
    
    switch (frequency) {
      case 'monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
      case 'quarterly':
        nextDate.setMonth(nextDate.getMonth() + 3);
        break;
      case 'yearly':
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        break;
    }
    
    nextDate.setDate(billingDay);
    return nextDate;
  };

  // Mock data for dropdowns
  const mockCustomers = [
    { _id: 'cust_001', name: 'ABC Corp' },
    { _id: 'cust_002', name: 'XYZ Ltd' },
    { _id: 'cust_003', name: 'Tech Solutions' },
    { _id: 'cust_004', name: 'StartupCo' },
    { _id: 'cust_005', name: 'Enterprise Corp' }
  ];

  const mockProjects = [
    { _id: 'proj_001', name: 'E-commerce Platform' },
    { _id: 'proj_002', name: 'Mobile App Development' },
    { _id: 'proj_003', name: 'Website Redesign' },
    { _id: 'proj_004', name: 'CRM Integration' },
    { _id: 'proj_005', name: 'Cloud Migration' }
  ];

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <SupportLayout
      title="Recurring Revenue"
      subtitle="Manage recurring billing and subscriptions"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="space-y-6">
        {/* Stats Cards - Matching Reference Image */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-sm text-cream mb-1">Total Recurring Amount</p>
            <h2 className="text-xl font-semibold text-cream">${stats.totalRecurringAmount.toLocaleString()} / month</h2>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-sm text-cream mb-1">Active Recurring Deals</p>
            <h2 className="text-xl font-semibold text-blue-400">{stats.activeRecurringDeals}</h2>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-sm text-cream mb-1">Average Deal Value</p>
            <h2 className="text-xl font-semibold text-purple-400">${stats.averageDealValue}</h2>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-sm text-cream mb-1">Churn Rate</p>
            <h2 className="text-xl font-semibold text-orange-400">{stats.churnRate}%</h2>
          </div>
        </div>

        {/* Recurring Revenue Table Section */}
        <div className="bg-black/60 border border-white/20 rounded-2xl backdrop-blur-md overflow-hidden">
          {/* Table Header Section */}
          <div className="p-6 border-b border-gray/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-pink">Recurring Revenue Table</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Recurring
                </button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream" size={18} />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-black/40 border border-gray/30 rounded-xl pl-10 pr-4 py-2 text-cream placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                  />
                </div>
                <button className="bg-gray/20 text-cream border border-gray/40 px-4 py-2 rounded-xl text-sm hover:bg-gray/30 transition-colors">
                  Filters
                </button>
              </div>
            </div>
          </div>

          {/* Table Header - Matching Reference Image */}
          <div className="bg-gray/20 border-b border-gray/30">
            <div className="grid grid-cols-6 gap-4 p-4">
              <div className="text-cream font-medium text-sm">Frequency</div>
              <div className="text-cream font-medium text-sm">Client</div>
              <div className="text-cream font-medium text-sm">Plan</div>
              <div className="text-cream font-medium text-sm">Amount</div>
              <div className="text-cream font-medium text-sm">Status</div>
              <div className="text-cream font-medium text-sm">Next Billing</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray/20">
            {filteredData.length > 0 ? filteredData.map((item) => (
              <div key={item._id} className="grid grid-cols-6 gap-4 p-4 hover:bg-gray/10 transition-all duration-200">
                <div className="text-cream/70 capitalize">{item.frequency}</div>
                <div className="text-cream/90 font-medium">{item.customer_name}</div>
                <div className="text-cream/70">{item.plan_name}</div>
                <div className="text-cream font-medium">${item.amount}</div>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setOpenStatusDropdown(openStatusDropdown === item._id ? null : item._id)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${getStatusColor(item.status)} hover:opacity-80`}
                  >
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    <ChevronDown size={12} className={`transition-transform duration-200 ${openStatusDropdown === item._id ? 'rotate-180' : ''}`} />
                  </button>
                  {openStatusDropdown === item._id && (
                    <div className="absolute top-full left-0 mt-1 bg-black/90 border border-gray/40 rounded-lg shadow-lg z-10 min-w-[120px]">
                      {['active', 'paused', 'cancelled'].map((status) => (
                        <button
                          key={status}
                          onClick={() => {
                            handleStatusChange(item._id, status as 'active' | 'paused' | 'cancelled');
                            setOpenStatusDropdown(null);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs hover:bg-gray/20 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                            item.status === status ? 'bg-gray/30 text-cream' : 'text-cream/70'
                          }`}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-cream/70">{new Date(item.next_billing_date).toLocaleDateString()}</div>
              </div>
            )) : (
              <div className="p-8 text-center text-cream/60">
                No recurring plans found matching your search
              </div>
            )}
          </div>
        </div>

        {/* Add Recurring Modal */}
        <AddRecurringModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddRecurring}
          customers={mockCustomers}
          projects={mockProjects}
        />

      </div>
    </SupportLayout>
  );
};

// AddRecurringModal Component
interface AddRecurringModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RecurringPayload) => void;
  customers: { _id: string; name: string }[];
  projects: { _id: string; name: string }[];
}

const AddRecurringModal: React.FC<AddRecurringModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  customers,
  projects
}) => {
  const [formData, setFormData] = useState<RecurringPayload>({
    project_id: '',
    customer_id: '',
    plan_name: '',
    amount: 0,
    frequency: 'monthly',
    status: 'active',
    start_date: new Date(),
    billing_day: 1,
    auto_renew: true,
    payment_method: 'Credit Card'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof RecurringPayload, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customer_id) newErrors.customer_id = 'Customer is required';
    if (!formData.project_id) newErrors.project_id = 'Project is required';
    if (!formData.plan_name.trim()) newErrors.plan_name = 'Plan name is required';
    if (formData.amount <= 0) newErrors.amount = 'Amount must be greater than 0';
    if (formData.billing_day < 1 || formData.billing_day > 31) {
      newErrors.billing_day = 'Billing day must be between 1 and 31';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      onSubmit(formData);
      handleClose();
    } catch (error) {
      console.error('Error creating recurring:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      project_id: '',
      customer_id: '',
      plan_name: '',
      amount: 0,
      frequency: 'monthly',
      status: 'active',
      start_date: new Date(),
      billing_day: 1,
      auto_renew: true,
      payment_method: 'Credit Card'
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-black/95 border border-gray/40 rounded-xl w-full max-w-lg backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray/30">
          <h2 className="text-lg font-semibold text-pink flex items-center gap-2">
            <Plus className="text-pink" size={18} />
            Add Recurring Plan
          </h2>
          <button
            onClick={handleClose}
            className="text-cream/50 hover:text-cream transition-colors p-1"
            disabled={isSubmitting}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          {/* Customer and Project Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Customer *</label>
              <select
                value={formData.customer_id}
                onChange={(e) => handleInputChange('customer_id', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.customer_id ? 'border-red-500' : 'border-gray/30'
                }`}
                disabled={isSubmitting}
              >
                <option value="">Select Customer</option>
                {customers.map(customer => (
                  <option key={customer._id} value={customer._id}>{customer.name}</option>
                ))}
              </select>
              {errors.customer_id && <p className="text-red-400 text-xs mt-1">{errors.customer_id}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Project *</label>
              <select
                value={formData.project_id}
                onChange={(e) => handleInputChange('project_id', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.project_id ? 'border-red-500' : 'border-gray/30'
                }`}
                disabled={isSubmitting}
              >
                <option value="">Select Project</option>
                {projects.map(project => (
                  <option key={project._id} value={project._id}>{project.name}</option>
                ))}
              </select>
              {errors.project_id && <p className="text-red-400 text-xs mt-1">{errors.project_id}</p>}
            </div>
          </div>

          {/* Plan Name */}
          <div>
            <label className="block text-xs font-medium text-cream/90 mb-1">Plan Name *</label>
            <input
              type="text"
              value={formData.plan_name}
              onChange={(e) => handleInputChange('plan_name', e.target.value)}
              className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                errors.plan_name ? 'border-red-500' : 'border-gray/30'
              }`}
              placeholder="e.g., Premium Support Plan"
              disabled={isSubmitting}
            />
            {errors.plan_name && <p className="text-red-400 text-xs mt-1">{errors.plan_name}</p>}
          </div>

          {/* Amount and Frequency Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Amount ($) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.amount || ''}
                onChange={(e) => handleInputChange('amount', parseFloat(e.target.value) || 0)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.amount ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="0.00"
                disabled={isSubmitting}
              />
              {errors.amount && <p className="text-red-400 text-xs mt-1">{errors.amount}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Frequency</label>
              <select
                value={formData.frequency}
                onChange={(e) => handleInputChange('frequency', e.target.value as 'monthly' | 'quarterly' | 'yearly')}
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all"
                disabled={isSubmitting}
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>

          {/* Start Date and Billing Day Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Start Date</label>
              <input
                type="date"
                value={formData.start_date.toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('start_date', new Date(e.target.value))}
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Billing Day</label>
              <input
                type="number"
                min="1"
                max="31"
                value={formData.billing_day}
                onChange={(e) => handleInputChange('billing_day', parseInt(e.target.value) || 1)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.billing_day ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="1"
                disabled={isSubmitting}
              />
              {errors.billing_day && <p className="text-red-400 text-xs mt-1">{errors.billing_day}</p>}
            </div>
          </div>

          {/* Status and Payment Method Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value as 'active' | 'paused' | 'cancelled' | 'pending')}
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all"
                disabled={isSubmitting}
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="paused">Paused</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Payment</label>
              <select
                value={formData.payment_method}
                onChange={(e) => handleInputChange('payment_method', e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all"
                disabled={isSubmitting}
              >
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="PayPal">PayPal</option>
                <option value="Check">Check</option>
              </select>
            </div>
          </div>

          {/* Auto Renew */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="auto_renew"
              checked={formData.auto_renew}
              onChange={(e) => handleInputChange('auto_renew', e.target.checked)}
              className="w-4 h-4 text-pink bg-black/40 border-gray/30 rounded focus:ring-pink focus:ring-1"
              disabled={isSubmitting}
            />
            <label htmlFor="auto_renew" className="text-xs text-cream/90">
              Enable auto-renewal
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray/30">
            <button
              type="button"
              onClick={handleClose}
              className="px-3 py-2 text-sm text-cream/70 hover:text-cream transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-pink hover:bg-pink/90 text-cream px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={14} />
              {isSubmitting ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SupportRecurring;
