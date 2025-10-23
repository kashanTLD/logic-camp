import React, { useState } from 'react';
import SalesLayout from '../SalesLayout';
import { Search, Filter } from 'lucide-react';

// Mock business directory data
const mockBusinessData = [
  {
    id: 1,
    business_name: "Tech Solutions Inc",
    contact_person: "John Smith",
    email: "john@techsolutions.com",
    phone: "+1 (555) 123-4567",
    industry: "Technology",
    status: "Active",
    location: "New York, NY",
    last_contact: "2024-10-20",
    notes: "Interested in web development services"
  },
  {
    id: 2,
    business_name: "Digital Marketing Pro",
    contact_person: "Sarah Johnson",
    email: "sarah@digitalmarketing.com",
    phone: "+1 (555) 234-5678",
    industry: "Marketing",
    status: "Prospect",
    location: "Los Angeles, CA",
    last_contact: "2024-10-18",
    notes: "Needs mobile app development"
  },
  {
    id: 3,
    business_name: "E-commerce Experts",
    contact_person: "Mike Davis",
    email: "mike@ecommerce.com",
    phone: "+1 (555) 345-6789",
    industry: "E-commerce",
    status: "Lead",
    location: "Chicago, IL",
    last_contact: "2024-10-15",
    notes: "Looking for complete e-commerce solution"
  },
  {
    id: 4,
    business_name: "Startup Innovations",
    contact_person: "Emily Wilson",
    email: "emily@startup.com",
    phone: "+1 (555) 456-7890",
    industry: "Startup",
    status: "Active",
    location: "San Francisco, CA",
    last_contact: "2024-10-22",
    notes: "Regular client for multiple projects"
  },
  {
    id: 5,
    business_name: "Healthcare Systems",
    contact_person: "David Brown",
    email: "david@healthcare.com",
    phone: "+1 (555) 567-8901",
    industry: "Healthcare",
    status: "Inactive",
    location: "Boston, MA",
    last_contact: "2024-09-30",
    notes: "Previous client, potential for reactivation"
  },
  {
    id: 6,
    business_name: "Financial Services Co",
    contact_person: "Lisa Anderson",
    email: "lisa@financial.com",
    phone: "+1 (555) 678-9012",
    industry: "Finance",
    status: "Prospect",
    location: "Miami, FL",
    last_contact: "2024-10-19",
    notes: "Interested in fintech solutions"
  },
  {
    id: 7,
    business_name: "Education Platform",
    contact_person: "Robert Johnson",
    email: "robert@education.com",
    phone: "+1 (555) 789-0123",
    industry: "Education",
    status: "Lead",
    location: "Seattle, WA",
    last_contact: "2024-10-17",
    notes: "Needs learning management system"
  }
];

const SalesDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [filteredData, setFilteredData] = useState(mockBusinessData);

  // Filter data based on search and status
  React.useEffect(() => {
    let filtered = mockBusinessData;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(business =>
        business.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        business.contact_person.toLowerCase().includes(searchTerm.toLowerCase()) ||
        business.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        business.industry.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'All') {
      filtered = filtered.filter(business => business.status === statusFilter);
    }

    setFilteredData(filtered);
  }, [searchTerm, statusFilter]);

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-cream/20 text-cream border border-cream/30';
      case 'Prospect':
        return 'bg-blue-400/20 text-blue-400 border border-blue-400/30';
      case 'Lead':
        return 'bg-purple-400/20 text-purple-400 border border-purple-400/30';
      case 'Inactive':
        return 'bg-gray-400/20 text-gray-400 border border-gray-400/30';
      default:
        return 'bg-orange-400/20 text-orange-400 border border-orange-400/30';
    }
  };

  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="Business Directory Management"
    >
      {/* Search and Filter Section */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={20} />
          <input
            type="text"
            placeholder="search input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-black/40 border border-gray/40 rounded-lg text-cream placeholder-cream/50 focus:outline-none focus:border-cream/50 transition-colors"
          />
        </div>
        
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-black/40 border border-gray/40 rounded-lg px-4 py-3 pr-10 text-cream focus:outline-none focus:border-cream/50 transition-colors cursor-pointer"
          >
            <option value="All">status dropdown</option>
            <option value="Active">Active</option>
            <option value="Prospect">Prospect</option>
            <option value="Lead">Lead</option>
            <option value="Inactive">Inactive</option>
          </select>
          <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cream/50 pointer-events-none" size={16} />
        </div>
      </div>

      {/* Business Directory Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <h3 className="text-lg font-medium text-cream/90 mb-6">All Business Directories</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray/30">
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Business Name</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Contact Person</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Email</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Phone</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Industry</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Status</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Location</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Last Contact</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((business) => (
                <tr key={business.id} className="border-b border-gray/20 hover:bg-gray/10 transition-colors">
                  <td className="py-4 text-cream/90 font-medium">{business.business_name}</td>
                  <td className="py-4 text-cream/80">{business.contact_person}</td>
                  <td className="py-4 text-cream/70">{business.email}</td>
                  <td className="py-4 text-cream/70">{business.phone}</td>
                  <td className="py-4 text-cream/80">{business.industry}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(business.status)}`}>
                      {business.status}
                    </span>
                  </td>
                  <td className="py-4 text-cream/70">{business.location}</td>
                  <td className="py-4 text-cream/70">{business.last_contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-cream/50">
              No businesses found matching your criteria.
            </div>
          )}
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-4 gap-6 mt-8">
        <div className="bg-black/40 border border-cream/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-cream text-2xl font-bold mb-1">{mockBusinessData.length}</h3>
          <p className="text-cream/70 text-sm">total businesses</p>
        </div>
        <div className="bg-black/40 border border-blue-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-blue-400 text-2xl font-bold mb-1">
            {mockBusinessData.filter(b => b.status === 'Active').length}
          </h3>
          <p className="text-cream/70 text-sm">active clients</p>
        </div>
        <div className="bg-black/40 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-purple-400 text-2xl font-bold mb-1">
            {mockBusinessData.filter(b => b.status === 'Prospect' || b.status === 'Lead').length}
          </h3>
          <p className="text-cream/70 text-sm">prospects & leads</p>
        </div>
        <div className="bg-black/40 border border-orange-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-orange-400 text-2xl font-bold mb-1">
            {new Set(mockBusinessData.map(b => b.industry)).size}
          </h3>
          <p className="text-cream/70 text-sm">industries</p>
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesDirectory;
