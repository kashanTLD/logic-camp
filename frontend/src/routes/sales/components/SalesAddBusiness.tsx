import React, { useState } from 'react';
import SalesLayout from '../SalesLayout';
import { Search, Filter } from 'lucide-react';

// Mock leads data - this would come from your backend/database
const mockLeadsData = [
  {
    id: 1,
    leadName: "Tech Solutions Inc",
    contactPerson: "John Smith",
    email: "john@techsolutions.com",
    phone: "+1 (555) 123-4567",
    status: "New",
    source: "Website",
    dateCreated: "2024-10-20",
    priority: "High"
  },
  {
    id: 2,
    leadName: "Digital Marketing Pro",
    contactPerson: "Sarah Johnson",
    email: "sarah@digitalmarketing.com",
    phone: "+1 (555) 234-5678",
    status: "Contacted",
    source: "Referral",
    dateCreated: "2024-10-18",
    priority: "Medium"
  },
  {
    id: 3,
    leadName: "E-commerce Experts",
    contactPerson: "Mike Davis",
    email: "mike@ecommerceexperts.com",
    phone: "+1 (555) 345-6789",
    status: "Qualified",
    source: "Social Media",
    dateCreated: "2024-10-15",
    priority: "High"
  },
  {
    id: 4,
    leadName: "Startup Innovations",
    contactPerson: "Emily Wilson",
    email: "emily@startupinnovations.com",
    phone: "+1 (555) 456-7890",
    status: "New",
    source: "Cold Call",
    dateCreated: "2024-10-22",
    priority: "Low"
  },
  {
    id: 5,
    leadName: "Healthcare Systems",
    contactPerson: "David Brown",
    email: "david@healthcaresystems.com",
    phone: "+1 (555) 567-8901",
    status: "Proposal Sent",
    source: "Website",
    dateCreated: "2024-10-10",
    priority: "High"
  }
];

const SalesAddBusiness: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [leadsData] = useState(mockLeadsData);
  const [filteredData, setFilteredData] = useState(mockLeadsData);

  // Filter data based on search and status
  React.useEffect(() => {
    let filtered = leadsData;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm)
      );
    }

    // Apply status filter
    if (statusFilter !== 'All') {
      filtered = filtered.filter(lead => lead.status === statusFilter);
    }

    setFilteredData(filtered);
  }, [searchTerm, statusFilter, leadsData]);

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-400/20 text-blue-400 border border-blue-400/30';
      case 'Contacted':
        return 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30';
      case 'Qualified':
        return 'bg-green-400/20 text-green-400 border border-green-400/30';
      case 'Proposal Sent':
        return 'bg-purple-400/20 text-purple-400 border border-purple-400/30';
      case 'Closed':
        return 'bg-cream/20 text-cream border border-cream/30';
      default:
        return 'bg-gray-400/20 text-gray-400 border border-gray-400/30';
    }
  };


  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="Leads Management"
    >
      {/* Search and Filter Section */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={20} />
          <input
            type="text"
            placeholder="Search leads..."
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
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Closed">Closed</option>
          </select>
          <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cream/50 pointer-events-none" size={16} />
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-cream/90">Leads ({filteredData.length})</h3>
          <div className="text-cream/60 text-sm">
            Leads created from the main dashboard will appear here automatically
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray/30">
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Lead Name</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Contact Person</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Email</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Phone</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Status</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">Date Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((lead) => (
                <tr key={lead.id} className="border-b border-gray/20 hover:bg-gray/10 transition-colors">
                  <td className="py-4 text-cream/90 font-medium">{lead.leadName}</td>
                  <td className="py-4 text-cream/80">{lead.contactPerson}</td>
                  <td className="py-4 text-cream/70">{lead.email}</td>
                  <td className="py-4 text-cream/70">{lead.phone}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 text-cream/70">{lead.dateCreated}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-cream/50">
              No leads found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesAddBusiness;
