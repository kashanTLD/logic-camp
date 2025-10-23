import React, { useState } from 'react';
import SalesLayout from '../SalesLayout';
import { Save, X } from 'lucide-react';

interface BusinessFormData {
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  location: string;
  website: string;
  companySize: string;
  budget: string;
  notes: string;
}

const SalesAddBusiness: React.FC = () => {
  const [formData, setFormData] = useState<BusinessFormData>({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    industry: '',
    location: '',
    website: '',
    companySize: '',
    budget: '',
    notes: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Here you would integrate with your backend API
      console.log('Adding new business:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form after successful submission
      setFormData({
        businessName: '',
        contactPerson: '',
        email: '',
        phone: '',
        industry: '',
        location: '',
        website: '',
        companySize: '',
        budget: '',
        notes: ''
      });
      
      alert('Business added successfully!');
    } catch (error) {
      console.error('Error adding business:', error);
      alert('Error adding business. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      businessName: '',
      contactPerson: '',
      email: '',
      phone: '',
      industry: '',
      location: '',
      website: '',
      companySize: '',
      budget: '',
      notes: ''
    });
  };

  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="Add New Business Lead"
    >
      <div className="max-w-4xl mx-auto">
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-semibold text-cream/90 mb-8 text-center">Add New business</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1: Business Name and Contact Person */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="Business Name"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     placeholder-cream
    /50 focus:outline-none focus:border-cream/50 transition-colors"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  placeholder="Contact Person"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     placeholder-cream
    /50 focus:outline-none focus:border-cream/50 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Row 2: Email and Phone */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     placeholder-cream
    /50 focus:outline-none focus:border-cream/50 transition-colors"
                  required
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     placeholder-cream
    /50 focus:outline-none focus:border-cream/50 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Row 3: Website (Full Width) */}
            <div>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="Website URL"
                className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
 placeholder-cream
/50 focus:outline-none focus:border-crea/50 transition-colors"
              />
            </div>

            {/* Row 4: Industry and Location */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     focus:outline-none focus:border-cream
/50 transition-colors"
                  required
                >
                  <option value="">Select Industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Education">Education</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Location"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     placeholder-cream
    /50 focus:outline-none focus:border-cream/50 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Row 5: Company Size, Budget, and Status */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <select
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     focus:outline-none focus:border-cream
/50 transition-colors"
                  required
                >
                  <option value="">Company Size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>
              <div>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     focus:outline-none focus:border-cream
/50 transition-colors"
                  required
                >
                  <option value="">Budget Range</option>
                  <option value="Under $5K">Under $5K</option>
                  <option value="$5K - $15K">$5K - $15K</option>
                  <option value="$15K - $50K">$15K - $50K</option>
                  <option value="$50K - $100K">$50K - $100K</option>
                  <option value="$100K+">$100K+</option>
                </select>
              </div>
              <div>
                <select
                  name="status"
                  className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
     focus:outline-none focus:border-cream
/50 transition-colors"
                  defaultValue="Lead"
                >
                  <option value="Lead">Lead</option>
                  <option value="Prospect">Prospect</option>
                  <option value="Active">Active</option>
                </select>
              </div>
            </div>

            {/* Row 6: Notes (Full Width) */}
            <div>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Additional Notes"
                rows={4}
                className="w-full px-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream
 placeholder-cream
/50 focus:outline-none focus:border-crea/50 transition-colors resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-2 px-6 py-3 bg-gray-600/20 hover:bg-gray-600/30 text-gray-300 border border-gray-600/40 rounded-lg transition-all duration-200"
              >
                <X size={18} />
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-3
        /20 hover:bg-cream
        /30 text-cream
         border border-cream
        /40 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={18} />
                {isLoading ? 'Adding...' : 'Add Business'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesAddBusiness;
