import React, { useState } from "react";
import AdminLayout from "../AdminLayout";
import { Search, Plus, Edit, Trash2, ExternalLink, Phone, Mail, MapPin } from "lucide-react";
import AddBusinessModal from "../../../common/AddBusinessModal";
import EditBusinessModal from "../../../common/EditBusinessModal";
import type { Business } from "../../../types/business";


const BusinessDirectory: React.FC = () => {
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'prospecting' | 'contacted' | 'interested' | 'not_interested'>('all');
  const [businesses, setBusinesses] = useState<Business[]>([
    {
      _id: '1',
      business_name: 'TechCorp Solutions',
      owner_name: 'John Anderson',
      email: 'john@techcorp.com',
      phone_number: '+1-555-0123',
      status: 'interested',
      industry: 'Technology',
      website: 'https://techcorp.com',
      address: '123 Tech Street',
      country: 'United States',
      postal_code: '10001',
      source: 'LinkedIn',
      agent_id: 'agent_001',
      agent_name: 'Sarah Johnson',
      created_at: new Date('2024-10-15'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: '2',
      business_name: 'Green Energy Ltd',
      owner_name: 'Maria Rodriguez',
      email: 'maria@greenenergy.com',
      phone_number: '+1-555-0456',
      status: 'contacted',
      industry: 'Energy',
      website: 'https://greenenergy.com',
      address: '456 Solar Avenue',
      country: 'Canada',
      postal_code: 'M5V 3A8',
      source: 'Cold Outreach',
      agent_id: 'agent_002',
      agent_name: 'Mike Wilson',
      created_at: new Date('2024-10-12'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: '3',
      business_name: 'Fashion Forward Inc',
      owner_name: 'Emily Chen',
      email: 'emily@fashionforward.com',
      phone_number: '+1-555-0789',
      status: 'prospecting',
      industry: 'Fashion',
      website: 'https://fashionforward.com',
      address: '789 Style Boulevard',
      country: 'United States',
      postal_code: '90210',
      source: 'Website',
      agent_id: 'agent_001',
      agent_name: 'Sarah Johnson',
      created_at: new Date('2024-10-10'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: '4',
      business_name: 'HealthCare Plus',
      owner_name: 'Dr. Robert Kim',
      email: 'robert@healthcareplus.com',
      phone_number: '+1-555-0321',
      status: 'not_interested',
      industry: 'Healthcare',
      website: 'https://healthcareplus.com',
      address: '321 Medical Center Dr',
      country: 'United States',
      postal_code: '30309',
      source: 'Referral',
      agent_id: 'agent_003',
      agent_name: 'David Brown',
      created_at: new Date('2024-10-08'),
      updated_at: new Date('2024-10-12')
    },
    {
      _id: '5',
      business_name: 'EduTech Innovations',
      owner_name: 'Lisa Thompson',
      email: 'lisa@edutech.com',
      phone_number: '+1-555-0654',
      status: 'interested',
      industry: 'Education',
      website: 'https://edutech.com',
      address: '654 Learning Lane',
      country: 'United Kingdom',
      postal_code: 'SW1A 1AA',
      source: 'Trade Show',
      agent_id: 'agent_002',
      agent_name: 'Mike Wilson',
      created_at: new Date('2024-10-05'),
      updated_at: new Date('2024-10-10')
    },
    {
      _id: '6',
      business_name: 'Food Delivery Express',
      owner_name: 'Carlos Martinez',
      email: 'carlos@foodexpress.com',
      phone_number: '+1-555-0987',
      status: 'contacted',
      industry: 'Food & Beverage',
      address: '987 Delivery Drive',
      country: 'Mexico',
      postal_code: '01000',
      source: 'Google Ads',
      agent_id: 'agent_003',
      agent_name: 'David Brown',
      created_at: new Date('2024-10-03'),
      updated_at: new Date('2024-10-08')
    }
  ]);

  // Filter businesses based on search and status
  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = 
      business.business_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (business.owner_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (business.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (business.industry || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (business.country || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || business.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Handle actions
  const handleEdit = (businessId: string) => {
    const business = businesses.find(b => b._id === businessId);
    if (business) {
      setSelectedBusiness(business);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (businessId: string) => {
    setBusinesses(prev => prev.filter(business => business._id !== businessId));
  };

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [sidebarSelectedBusiness, setSidebarSelectedBusiness] = useState<Business | null>(null);

  const handleAddBusiness = () => {
    setIsAddModalOpen(true);
  };

  const handleBusinessAdded = (newBusiness: Business) => {
    setBusinesses(prev => [newBusiness, ...prev]);
  };

  const handleBusinessUpdated = (updatedBusiness: Business) => {
    setBusinesses(prev => prev.map(business => 
      business._id === updatedBusiness._id ? updatedBusiness : business
    ));
    // Update sidebar selected business if it was the one being edited
    if (sidebarSelectedBusiness?._id === updatedBusiness._id) {
      setSidebarSelectedBusiness(updatedBusiness);
    }
  };

  // Handle business selection for sidebar actions
  const handleBusinessSelect = (business: Business) => {
    setSidebarSelectedBusiness(business);
  };

  const handleStatusChange = (businessId: string, newStatus: Business['status']) => {
    setBusinesses(prev => prev.map(business => 
      business._id === businessId 
        ? { ...business, status: newStatus, updated_at: new Date() }
        : business
    ));
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  // Get status badge color
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'prospecting': return 'bg-blue-500/20 text-blue-300 border border-blue-500/30';
      case 'contacted': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'interested': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'not_interested': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };


  // Calculate stats
  const stats = {
    total: businesses.length,
    prospecting: businesses.filter(b => b.status === 'prospecting').length,
    contacted: businesses.filter(b => b.status === 'contacted').length,
    interested: businesses.filter(b => b.status === 'interested').length,
    not_interested: businesses.filter(b => b.status === 'not_interested').length
  };

  return (
    <AdminLayout
      title="Business Directory"
      subtitle="Manage business contacts and prospects"
      userName="Admin"
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
      onBusinessAdded={handleBusinessAdded}
      onBusinessUpdated={handleBusinessUpdated}
      selectedBusiness={sidebarSelectedBusiness}
    >
      <div className="h-full flex flex-col">
        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
            <h4 className="text-2xl font-semibold text-parrot mb-1">{stats.total}</h4>
            <p className="text-cream/70 text-sm">Total Businesses</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
            <h4 className="text-2xl font-semibold text-blue-300 mb-1">{stats.prospecting}</h4>
            <p className="text-cream/70 text-sm">Prospecting</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
            <h4 className="text-2xl font-semibold text-yellow-300 mb-1">{stats.contacted}</h4>
            <p className="text-cream/70 text-sm">Contacted</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
            <h4 className="text-2xl font-semibold text-green-300 mb-1">{stats.interested}</h4>
            <p className="text-cream/70 text-sm">Interested</p>
          </div>
          <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
            <h4 className="text-2xl font-semibold text-red-300 mb-1">{stats.not_interested}</h4>
            <p className="text-cream/70 text-sm">Not Interested</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mb-4">
          <button
            onClick={handleAddBusiness}
            className="bg-parrot hover:bg-parrot/90 text-black px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Business
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mb-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={18} />
              <input
                type="text"
                placeholder="Search businesses, owners, email, industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-gray/30 rounded-lg pl-10 pr-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-black/40 border border-gray/30 text-cream px-4 py-3 rounded-lg focus:ring-2 focus:ring-parrot focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="prospecting">Prospecting</option>
              <option value="contacted">Contacted</option>
              <option value="interested">Interested</option>
              <option value="not_interested">Not Interested</option>
            </select>
          </div>
        </div>

        {/* Business Directory Table */}
        <div className="flex-1 bg-black/40 border border-gray/40 rounded-lg backdrop-blur-md overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-8 gap-4 p-4 border-b border-gray/30 bg-gray/20">
            <div className="text-cream/90 font-medium text-sm">Business</div>
            <div className="text-cream/90 font-medium text-sm">Owner</div>
            <div className="text-cream/90 font-medium text-sm">Contact</div>
            <div className="text-cream/90 font-medium text-sm">Industry</div>
            <div className="text-cream/90 font-medium text-sm">Location</div>
            <div className="text-cream/90 font-medium text-sm">Status</div>
            <div className="text-cream/90 font-medium text-sm">Agent</div>
            <div className="text-cream/90 font-medium text-sm text-center">Actions</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray/20 overflow-y-auto chat-scrollbar" style={{ maxHeight: 'calc(100vh - 400px)' }}>
            {filteredBusinesses.length > 0 ? filteredBusinesses.map((business) => (
              <div 
                key={business._id} 
                className={`grid grid-cols-8 gap-4 p-4 hover:bg-gray/10 transition-all duration-200 items-center cursor-pointer ${
                  sidebarSelectedBusiness?._id === business._id ? 'bg-parrot/10 border-l-4 border-parrot' : ''
                }`}
                onClick={() => handleBusinessSelect(business)}
              >
                {/* Business Name & Website */}
                <div>
                  <div className="text-cream/90 font-medium">{business.business_name}</div>
                  {business.website && (
                    <a 
                      href={business.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-parrot hover:text-parrot/80 text-xs flex items-center gap-1 mt-1"
                    >
                      <ExternalLink size={12} />
                      Website
                    </a>
                  )}
                </div>

                {/* Owner */}
                <div className="text-cream/70">{business.owner_name || 'N/A'}</div>

                {/* Contact Info */}
                <div className="text-cream/70 text-sm">
                  {business.email && (
                    <div className="flex items-center gap-1 mb-1">
                      <Mail size={12} />
                      <span className="truncate">{business.email}</span>
                    </div>
                  )}
                  {business.phone_number && (
                    <div className="flex items-center gap-1">
                      <Phone size={12} />
                      <span>{business.phone_number}</span>
                    </div>
                  )}
                </div>

                {/* Industry */}
                <div className="text-cream/70">{business.industry || 'N/A'}</div>

                {/* Location */}
                <div className="text-cream/70 text-sm">
                  {business.country && (
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>{business.country}</span>
                    </div>
                  )}
                  {business.postal_code && (
                    <div className="text-cream/50 text-xs mt-1">{business.postal_code}</div>
                  )}
                </div>

                {/* Status */}
                <div>
                  <select
                    value={business.status}
                    onChange={(e) => handleStatusChange(business._id, e.target.value as any)}
                    className={`text-xs px-2 py-1 rounded-full border bg-transparent ${getStatusBadgeColor(business.status)}`}
                  >
                    <option value="prospecting">Prospecting</option>
                    <option value="contacted">Contacted</option>
                    <option value="interested">Interested</option>
                    <option value="not_interested">Not Interested</option>
                  </select>
                </div>

                {/* Agent */}
                <div className="text-cream/70 text-sm">{business.agent_name || 'Unassigned'}</div>

                {/* Actions */}
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={() => handleEdit(business._id)}
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                    title="Edit Business"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(business._id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                    title="Delete Business"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-cream/60">
                {searchQuery || statusFilter !== 'all' 
                  ? 'No businesses found matching your criteria' 
                  : 'No businesses in directory'
                }
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddBusinessModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onBusinessAdded={handleBusinessAdded}
      />

      <EditBusinessModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onBusinessUpdated={handleBusinessUpdated}
        business={selectedBusiness}
      />
    </AdminLayout>
  );
};

export default BusinessDirectory;
