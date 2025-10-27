import React, { useState } from 'react';
import Modal from './Modal';
import LoadingSpinner from './LoadingSpinner';
import { customerApi } from '../../../services/admin/customerApi';
import type { CustomerPayload, Customer } from '../../../types/customer';

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCustomerAdded: (customer: Customer) => void;
}

const AddCustomerModal: React.FC<AddCustomerModalProps> = ({ isOpen, onClose, onCustomerAdded }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<CustomerPayload>({
    name: '',
    company_name: '',
    email: '',
    phone_number: '',
    status: 'potential',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Customer name is required';
    }

    if (formData.email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (formData.phone_number && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone_number)) {
      errors.phone_number = 'Please enter a valid phone number';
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

      // Clean up empty fields
      const cleanedData = Object.entries(formData).reduce((acc, [key, value]) => {
        if (value && value.trim() !== '') {
          acc[key as keyof CustomerPayload] = value;
        }
        return acc;
      }, {} as CustomerPayload);

      const response = await customerApi.createCustomer(cleanedData);
      
      if (response.success && response.data) {
        onCustomerAdded(response.data.customer);
        handleClose();
      }
    } catch (error: any) {
      console.error('Error creating customer:', error);
      setError(error.message || 'Failed to create customer');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      company_name: '',
      email: '',
      phone_number: '',
      status: 'potential',
      notes: ''
    });
    setFormErrors({});
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Customer" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-500/20 border border-red-500/40 text-red-300 px-4 py-3 rounded-xl">
            ⚠️ {error}
          </div>
        )}

        {/* Customer Name */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Customer Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            placeholder="Enter customer name"
          />
          {formErrors.name && (
            <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Company Name
          </label>
          <input
            type="text"
            name="company_name"
            value={formData.company_name}
            onChange={handleInputChange}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            placeholder="Enter company name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            placeholder="Enter email address"
          />
          {formErrors.email && (
            <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleInputChange}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            placeholder="Enter phone number"
          />
          {formErrors.phone_number && (
            <p className="text-red-400 text-sm mt-1">{formErrors.phone_number}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
          >
            <option value="potential">Potential</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={3}
            className="w-full bg-black/40 border border-gray/30 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all resize-none"
            placeholder="Enter any additional notes"
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-4 pt-4 border-t border-gray/30">
          <button
            type="button"
            onClick={handleClose}
            className="bg-gray/20 hover:bg-gray/30 text-white border border-gray/40 hover:border-gray/60 px-6 py-3 rounded-xl font-medium transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-parrot hover:bg-parrot/80 text-black font-medium px-6 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" />
                Adding...
              </>
            ) : (
              'Add Customer'
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddCustomerModal;
