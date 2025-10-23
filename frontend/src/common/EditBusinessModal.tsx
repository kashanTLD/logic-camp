import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { Save, Loader2 } from 'lucide-react';
import type { Business, BusinessPayload, BusinessFormErrors } from '../types/business';

interface EditBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBusinessUpdated: (business: Business) => void;
  business: Business | null;
}

const EditBusinessModal: React.FC<EditBusinessModalProps> = ({
  isOpen,
  onClose,
  onBusinessUpdated,
  business
}) => {
  const [formData, setFormData] = useState<BusinessPayload>({
    business_name: '',
    owner_name: '',
    email: '',
    phone_number: '',
    status: 'prospecting',
    industry: '',
    website: '',
    address: '',
    country: '',
    postal_code: '',
    source: '',
    agent_id: '',
    notes: ''
  });

  const [errors, setErrors] = useState<BusinessFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  // Simplified options
  const industryOptions = ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'Other'];

  // Populate form when business changes
  useEffect(() => {
    if (business) {
      setFormData({
        business_name: business.business_name || '',
        owner_name: business.owner_name || '',
        email: business.email || '',
        phone_number: business.phone_number || '',
        status: business.status || 'prospecting',
        industry: business.industry || '',
        website: business.website || '',
        address: business.address || '',
        country: business.country || '',
        postal_code: business.postal_code || '',
        source: business.source || '',
        agent_id: business.agent_id || '',
        notes: business.notes || ''
      });
    }
  }, [business]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof BusinessFormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: BusinessFormErrors = {};

    // Required fields
    if (!formData.business_name.trim()) {
      newErrors.business_name = 'Business name is required';
    }

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Website validation
    if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
      newErrors.website = 'Website must start with http:// or https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !business) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call - replace with actual API integration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create updated business object
      const updatedBusiness: Business = {
        ...business,
        ...formData,
        updated_at: new Date()
      };

      onBusinessUpdated(updatedBusiness);
      handleClose();
    } catch (error) {
      console.error('Error updating business:', error);
      // Handle error - show toast or error message
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  if (!business) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Business" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Business Name */}
          <div className="md:col-span-2">
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Business Name *
            </label>
            <input
              type="text"
              name="business_name"
              value={formData.business_name}
              onChange={handleInputChange}
              className={`w-full bg-black/40 border ${errors.business_name ? 'border-red-500' : 'border-gray/30'} rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all`}
              placeholder="Enter business name"
            />
            {errors.business_name && (
              <p className="text-red-400 text-xs mt-1">{errors.business_name}</p>
            )}
          </div>

          {/* Owner Name */}
          <div>
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Owner Name
            </label>
            <input
              type="text"
              name="owner_name"
              value={formData.owner_name}
              onChange={handleInputChange}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              placeholder="Owner name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full bg-black/40 border ${errors.email ? 'border-red-500' : 'border-gray/30'} rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all`}
              placeholder="Email address"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Phone
            </label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleInputChange}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              placeholder="Phone number"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            >
              <option value="prospecting">Prospecting</option>
              <option value="contacted">Contacted</option>
              <option value="interested">Interested</option>
              <option value="not_interested">Not Interested</option>
            </select>
          </div>

          {/* Industry */}
          <div>
            <label className="block text-white/90 font-medium mb-1 text-sm">
              Industry
            </label>
            <select
              name="industry"
              value={formData.industry}
              onChange={handleInputChange}
              className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            >
              <option value="">Select industry</option>
              {industryOptions.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex gap-3 pt-3">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 bg-gray/20 hover:bg-gray/30 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-parrot hover:bg-parrot/90 text-black px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save size={16} />
                Update Business
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditBusinessModal;
