import React, { useState } from "react";
import SupportLayout from "../SupportLayout";
import { Plus, X, Save } from "lucide-react";
import type { Upsell, UpsellPayload } from "../../../types/upsell";

const SupportUpsell: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Mock upsell data based on the reference image structure
  const [upsellData, setUpsellData] = useState<Upsell[]>([
    {
      _id: "1",
      project_id: "proj_001",
      service_name: "SEO Optimization",
      project_name: "E-commerce Platform",
      sale_amount: 15000,
      upsell_amount: 3000,
      total_amount: 18000,
      payment_status: 'paid',
      payment_date: new Date('2024-10-15'),
      comments: 'Advanced SEO package with analytics',
      created_at: new Date('2024-10-01'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: "2",
      project_id: "proj_002",
      service_name: "Mobile App Development",
      project_name: "Corporate Website",
      sale_amount: 25000,
      upsell_amount: 8000,
      total_amount: 33000,
      payment_status: 'pending',
      comments: 'iOS and Android app development',
      created_at: new Date('2024-10-05'),
      updated_at: new Date('2024-10-05')
    },
    {
      _id: "3",
      project_id: "proj_003",
      service_name: "Digital Marketing",
      project_name: "Startup Landing Page",
      sale_amount: 8000,
      upsell_amount: 2000,
      total_amount: 10000,
      payment_status: 'paid',
      payment_date: new Date('2024-10-20'),
      comments: 'Social media marketing campaign',
      created_at: new Date('2024-10-10'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: "4",
      project_id: "proj_004",
      service_name: "Cloud Hosting",
      project_name: "E-learning Platform",
      sale_amount: 12000,
      upsell_amount: 1500,
      total_amount: 13500,
      payment_status: 'failed',
      comments: 'Premium hosting with CDN',
      created_at: new Date('2024-10-12'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: "5",
      project_id: "proj_005",
      service_name: "Maintenance Package",
      project_name: "Portfolio Website",
      sale_amount: 5000,
      upsell_amount: 800,
      total_amount: 5800,
      payment_status: 'pending',
      comments: '12-month maintenance and support',
      created_at: new Date('2024-10-14'),
      updated_at: new Date('2024-10-14')
    }
  ]);

  // Calculate totals
  const totals = {
    totalSaleAmount: upsellData.reduce((sum, item) => sum + item.sale_amount, 0),
    totalUpsellAmount: upsellData.reduce((sum, item) => sum + item.upsell_amount, 0),
    totalAmount: upsellData.reduce((sum, item) => sum + item.total_amount, 0)
  };


  // Handle adding new upsell
  const handleAddUpsell = (newUpsell: UpsellPayload) => {
    const upsell: Upsell = {
      _id: `upsell_${Date.now()}`,
      ...newUpsell,
      total_amount: newUpsell.sale_amount + newUpsell.upsell_amount,
      created_at: new Date(),
      updated_at: new Date()
    };
    
    setUpsellData(prevData => [...prevData, upsell]);
    setShowAddModal(false);
  };

  // Mock data for dropdowns
  const mockProjects = [
    { _id: 'proj_001', name: 'E-commerce Platform' },
    { _id: 'proj_002', name: 'Corporate Website' },
    { _id: 'proj_003', name: 'Startup Landing Page' },
    { _id: 'proj_004', name: 'Mobile App Development' },
    { _id: 'proj_005', name: 'CRM Integration' }
  ];

  const mockServices = [
    'SEO Optimization',
    'Mobile App Development',
    'Digital Marketing',
    'E-commerce Integration',
    'Cloud Migration',
    'Security Audit',
    'Performance Optimization',
    'UI/UX Design',
    'Database Management',
    'API Development'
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
      title="My Upsell"
      subtitle="Manage upsell opportunities and track revenue"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-pink mb-2">Upsell Management</h2>
            <p className="text-cream">Track and manage all upsell opportunities</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-parrot/20 text-cream border border-parrot/40 px-6 py-3 rounded-xl font-medium hover:bg-parrot/30 transition-colors"
            >
              Add New Upsell
            </button>
            <button className="bg-gray/20 text-cream border border-gray/40 px-6 py-3 rounded-xl font-medium hover:bg-gray/30 transition-colors">
              Export Report
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-cream mb-2">Total Sale Amount</h3>
            <p className="text-3xl font-bold text-blue-400">${totals.totalSaleAmount.toLocaleString()}</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-cream mb-2">Total Upsell Amount</h3>
            <p className="text-3xl font-bold text-purple-400">${totals.totalUpsellAmount.toLocaleString()}</p>
          </div>
          <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-cream mb-2">Total Amount</h3>
            <p className="text-3xl font-bold text-cream">${totals.totalAmount.toLocaleString()}</p>
          </div>
        </div>

        {/* Upsell Table */}
        <div className="bg-linear-to-br from-black/80 via-green/40 to-black/80 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl backdrop-blur-md overflow-hidden">
          {/* Table Header */}
          <div className="bg-gray/20 border-b border-gray/30">
            <div className="grid grid-cols-6 gap-4 p-4">
              <div className="text-cream/90 font-medium text-sm">No</div>
              <div className="text-cream/90 font-medium text-sm">Service</div>
              <div className="text-cream/90 font-medium text-sm">Project Name</div>
              <div className="text-cream/90 font-medium text-sm">Sale Amount</div>
              <div className="text-cream/90 font-medium text-sm">Upsell Amount</div>
              <div className="text-cream/90 font-medium text-sm">Total Amount</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray/20">
            {upsellData.map((item, index) => (
              <div key={item._id} className="grid grid-cols-6 gap-4 p-4 hover:bg-gray/10 transition-all duration-200">
                <div className="text-cream/90 font-medium">{index + 1}</div>
                <div className="text-cream/70">{item.service_name}</div>
                <div className="text-cream/70">{item.project_name}</div>
                <div className="text-blue-400 font-medium">${item.sale_amount.toLocaleString()}</div>
                <div className="text-purple-400 font-medium">${item.upsell_amount.toLocaleString()}</div>
                <div className="text-cream font-bold">${item.total_amount.toLocaleString()}</div>
              </div>
            ))}
          </div>

          {/* Table Footer with Totals */}
          <div className="border-t border-gray/30 bg-gray/10">
            <div className="grid grid-cols-6 gap-4 p-4 font-bold">
              <div className="text-cream/70">Total</div>
              <div className="text-cream/70">-</div>
              <div className="text-cream/70">-</div>
              <div className="text-blue-400">${totals.totalSaleAmount.toLocaleString()}</div>
              <div className="text-purple-400">${totals.totalUpsellAmount.toLocaleString()}</div>
              <div className="text-cream text-lg">${totals.totalAmount.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <h4 className="text-sm font-semibold text-cream mb-2">Total Upsells</h4>
            <p className="text-2xl font-bold text-cream">{upsellData.length}</p>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <h4 className="text-sm font-semibold text-cream mb-2">Paid</h4>
            <p className="text-2xl font-bold text-green-400">
              {upsellData.filter(item => item.payment_status === 'paid').length}
            </p>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <h4 className="text-sm font-semibold text-cream mb-2">Pending</h4>
            <p className="text-2xl font-bold text-yellow-400">
              {upsellData.filter(item => item.payment_status === 'pending').length}
            </p>
          </div>
          <div className="bg-black/60 border border-white/20 rounded-xl p-4 text-center">
            <h4 className="text-sm font-semibold text-cream mb-2">Failed</h4>
            <p className="text-2xl font-bold text-red-400">
              {upsellData.filter(item => item.payment_status === 'failed').length}
            </p>
          </div>
        </div>

        {/* Add Upsell Modal */}
        <AddUpsellModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddUpsell}
          projects={mockProjects}
          services={mockServices}
        />

      </div>
    </SupportLayout>
  );
};

// AddUpsellModal Component
interface AddUpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UpsellPayload) => void;
  projects: { _id: string; name: string }[];
  services: string[];
}

const AddUpsellModal: React.FC<AddUpsellModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  projects,
  services
}) => {
  const [formData, setFormData] = useState<UpsellPayload>({
    project_id: '',
    service_name: '',
    project_name: '',
    sale_amount: 0,
    upsell_amount: 0,
    payment_status: 'pending',
    payment_date: undefined,
    comments: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof UpsellPayload, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-populate project name when project is selected
      if (field === 'project_id') {
        const selectedProject = projects.find(p => p._id === value);
        newData.project_name = selectedProject?.name || '';
      }
      
      return newData;
    });
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.project_id) newErrors.project_id = 'Project is required';
    if (!formData.service_name.trim()) newErrors.service_name = 'Service is required';
    if (formData.sale_amount <= 0) newErrors.sale_amount = 'Sale amount must be greater than 0';
    if (formData.upsell_amount <= 0) newErrors.upsell_amount = 'Upsell amount must be greater than 0';
    if (formData.payment_status === 'paid' && !formData.payment_date) {
      newErrors.payment_date = 'Payment date is required for paid status';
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
      console.error('Error creating upsell:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      project_id: '',
      service_name: '',
      project_name: '',
      sale_amount: 0,
      upsell_amount: 0,
      payment_status: 'pending',
      payment_date: undefined,
      comments: ''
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
            Add Upsell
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
          {/* Project and Service Row */}
          <div className="grid grid-cols-2 gap-3">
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

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Service *</label>
              <select
                value={formData.service_name}
                onChange={(e) => handleInputChange('service_name', e.target.value)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.service_name ? 'border-red-500' : 'border-gray/30'
                }`}
                disabled={isSubmitting}
              >
                <option value="">Select Service</option>
                {services.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
              {errors.service_name && <p className="text-red-400 text-xs mt-1">{errors.service_name}</p>}
            </div>
          </div>

          {/* Amount Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Sale Amount ($) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.sale_amount || ''}
                onChange={(e) => handleInputChange('sale_amount', parseFloat(e.target.value) || 0)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.sale_amount ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="0.00"
                disabled={isSubmitting}
              />
              {errors.sale_amount && <p className="text-red-400 text-xs mt-1">{errors.sale_amount}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Upsell Amount ($) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.upsell_amount || ''}
                onChange={(e) => handleInputChange('upsell_amount', parseFloat(e.target.value) || 0)}
                className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                  errors.upsell_amount ? 'border-red-500' : 'border-gray/30'
                }`}
                placeholder="0.00"
                disabled={isSubmitting}
              />
              {errors.upsell_amount && <p className="text-red-400 text-xs mt-1">{errors.upsell_amount}</p>}
            </div>
          </div>

          {/* Total Amount Display */}
          {(formData.sale_amount > 0 || formData.upsell_amount > 0) && (
            <div className="bg-black/40 border border-gray/30 rounded-lg p-2 text-center">
              <span className="text-cream/70 text-xs">Total: </span>
              <span className="text-pink font-bold text-sm">
                ${(formData.sale_amount + formData.upsell_amount).toLocaleString()}
              </span>
            </div>
          )}

          {/* Payment Status and Date Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-cream/90 mb-1">Status</label>
              <select
                value={formData.payment_status}
                onChange={(e) => handleInputChange('payment_status', e.target.value as 'paid' | 'pending' | 'failed' | 'refunded')}
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all"
                disabled={isSubmitting}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>

            {formData.payment_status === 'paid' && (
              <div>
                <label className="block text-xs font-medium text-cream/90 mb-1">Payment Date *</label>
                <input
                  type="date"
                  value={formData.payment_date ? formData.payment_date.toISOString().split('T')[0] : ''}
                  onChange={(e) => handleInputChange('payment_date', new Date(e.target.value))}
                  className={`w-full bg-black/40 border rounded-lg px-3 py-2 text-sm text-cream focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all ${
                    errors.payment_date ? 'border-red-500' : 'border-gray/30'
                  }`}
                  disabled={isSubmitting}
                />
                {errors.payment_date && <p className="text-red-400 text-xs mt-1">{errors.payment_date}</p>}
              </div>
            )}
          </div>

          {/* Comments */}
          <div>
            <label className="block text-xs font-medium text-cream/90 mb-1">Comments</label>
            <textarea
              value={formData.comments || ''}
              onChange={(e) => handleInputChange('comments', e.target.value)}
              rows={2}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/50 focus:ring-1 focus:ring-pink/50 focus:border-pink/50 focus:outline-none transition-all resize-none"
              placeholder="Optional comments..."
              disabled={isSubmitting}
            />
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

export default SupportUpsell;
