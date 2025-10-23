import React, { useState } from "react";
import { Search, Plus, Edit, Trash2, Building, Mail, Phone } from "lucide-react";
import AddCustomerModal from "./AddCustomerModal";
import EditCustomerModal from "./EditCustomerModal";

// Customer interface based on Customer model
interface Customer {
  _id: string;
  name: string;
  company_name?: string;
  email?: string;
  phone_number?: string;
  status: 'active' | 'inactive' | 'potential';
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

// Customer form data interface for the modal
interface CustomerFormData {
  name: string;
  company_name: string;
  email: string;
  phone_number: string;
  status: 'active' | 'inactive' | 'potential';
  notes: string;
}

// Props interface for reusability
interface CustomersProps {
  onEdit?: (customerId: string) => void;
  onDelete?: (customerId: string) => void;
  onUpdateCustomer?: (customerId: string, customerData: CustomerFormData) => void;
  initialCustomers?: Customer[];
  showActions?: boolean;
}

const Customers: React.FC<CustomersProps> = ({
  onEdit,
  onDelete,
  onUpdateCustomer,
  initialCustomers,
  showActions = true
}) => {
  // State management
  const [activeTab, setActiveTab] = useState<'add' | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers || [
    {
      _id: '1',
      name: 'Acme Corporation',
      company_name: 'Acme Corp',
      email: 'contact@acmecorp.com',
      phone_number: '+92-321-1111111',
      status: 'active',
      notes: 'Long-term client, high priority',
      created_at: new Date('2024-01-15'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: '2',
      name: 'Tech Solutions Ltd',
      company_name: 'Tech Solutions',
      email: 'info@techsolutions.com',
      phone_number: '+92-302-2222222',
      status: 'active',
      notes: 'Regular maintenance contracts',
      created_at: new Date('2024-02-01'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: '3',
      name: 'Global Enterprises',
      company_name: 'Global Ent',
      email: 'sales@globalent.com',
      phone_number: '+92-345-3333333',
      status: 'potential',
      notes: 'Interested in our premium package',
      created_at: new Date('2024-03-10'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: '4',
      name: 'StartUp Inc',
      company_name: 'StartUp Inc',
      email: 'hello@startup.com',
      phone_number: '+92-300-4444444',
      status: 'active',
      notes: 'New client, requires onboarding',
      created_at: new Date('2024-04-05'),
      updated_at: new Date('2024-10-12')
    },
    {
      _id: '5',
      name: 'Legacy Systems',
      company_name: 'Legacy Sys',
      email: 'support@legacy.com',
      phone_number: '+92-333-5555555',
      status: 'inactive',
      notes: 'Contract ended, potential renewal',
      created_at: new Date('2024-05-20'),
      updated_at: new Date('2024-09-30')
    },
    {
      _id: '6',
      name: 'Innovation Hub',
      company_name: 'Innovation Hub',
      email: 'contact@innovhub.com',
      phone_number: '+92-311-6666666',
      status: 'active',
      notes: 'Premium client, VIP support',
      created_at: new Date('2024-06-15'),
      updated_at: new Date('2024-10-22')
    }
  ]);

  // Filter customers based on search
  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.company_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone_number?.includes(searchQuery)
  );

  // Handle actions
  const handleEdit = (customerId: string) => {
    if (onEdit) {
      onEdit(customerId);
    } else {
      // Find the customer and open edit modal
      const customer = customers.find(c => c._id === customerId);
      if (customer) {
        setSelectedCustomer(customer);
        setShowEditModal(true);
      }
    }
  };

  const handleDelete = (customerId: string) => {
    if (onDelete) {
      onDelete(customerId);
    } else {
      setCustomers(prev => prev.filter(customer => customer._id !== customerId));
    }
  };

  const handleAddCustomer = () => {
    setActiveTab('add');
    setShowAddModal(true);
  };

  // Handle saving new customer
  const handleSaveCustomer = async (customerData: CustomerFormData) => {
    const newCustomer: Customer = {
      _id: Date.now().toString(),
      name: customerData.name,
      company_name: customerData.company_name || undefined,
      email: customerData.email || undefined,
      phone_number: customerData.phone_number || undefined,
      status: customerData.status,
      notes: customerData.notes || undefined,
      created_at: new Date(),
      updated_at: new Date()
    };

    setCustomers(prev => [newCustomer, ...prev]);
    setActiveTab('all');
  };

  // Handle updating existing customer
  const handleUpdateCustomer = async (customerId: string, customerData: CustomerFormData) => {
    if (onUpdateCustomer) {
      onUpdateCustomer(customerId, customerData);
    } else {
      setCustomers(prev => prev.map(customer => 
        customer._id === customerId 
          ? {
              ...customer,
              name: customerData.name,
              company_name: customerData.company_name || undefined,
              email: customerData.email || undefined,
              phone_number: customerData.phone_number || undefined,
              status: customerData.status,
              notes: customerData.notes || undefined,
              updated_at: new Date()
            }
          : customer
      ));
    }
  };

  // Get status badge color
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'inactive': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      case 'potential': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Action Buttons */}
      <div className="mb-4">
        <div className="flex gap-2">
          <button
            onClick={handleAddCustomer}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              activeTab === 'add'
                ? 'bg-parrot text-black'
                : 'bg-black/40 text-cream/70 border border-gray/40 hover:text-cream hover:bg-gray/20'
            }`}
          >
            <Plus size={16} />
            Add Customer
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'all'
                ? 'bg-parrot text-cream'
                : 'bg-black/40 text-cream/70 border border-gray/40 hover:text-cream hover:bg-gray/20'
            }`}
          >
            All Customers
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={18} />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-gray/30 rounded-lg pl-10 pr-4 py-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
            />
          </div>
          <button className="bg-black/40 border border-gray/30 text-cream/70 hover:text-cream hover:bg-gray/20 px-6 py-3 rounded-lg font-medium transition-all duration-200">
            Filter
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="flex-1 bg-black/40 border border-gray/40 rounded-lg backdrop-blur-md overflow-hidden">
        {/* Table Header */}
        <div className={`grid gap-6 p-4 border-b border-gray/30 bg-gray/20 ${showActions ? 'grid-cols-7' : 'grid-cols-6'}`}>
          <div className="text-cream/90 font-medium text-sm">Customer Name</div>
          <div className="text-cream/90 font-medium text-sm">Company</div>
          <div className="text-cream/90 font-medium text-sm">Email</div>
          <div className="text-cream/90 font-medium text-sm">Phone</div>
          <div className="text-cream/90 font-medium text-sm text-center">Status</div>
          <div className="text-cream/90 font-medium text-sm">Notes</div>
          {showActions && (
            <div className="text-cream/90 font-medium text-sm text-center">Actions</div>
          )}
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray/20 overflow-y-auto chat-scrollbar" style={{ maxHeight: 'calc(100vh - 300px)' }}>
          {filteredCustomers.length > 0 ? filteredCustomers.map((customer) => (
            <div 
              key={customer._id} 
              className={`grid gap-6 p-4 hover:bg-gray/10 transition-all duration-200 items-center ${showActions ? 'grid-cols-7' : 'grid-cols-6'}`}
            >
              <div className="text-cream/90 font-medium">{customer.name}</div>
              <div className="text-cream/70 flex items-center gap-2">
                {customer.company_name && <Building size={14} className="text-cream/50" />}
                {customer.company_name || '-'}
              </div>
              <div className="text-cream/70 flex items-center gap-2 break-all">
                {customer.email && <Mail size={14} className="text-cream/50" />}
                {customer.email || '-'}
              </div>
              <div className="text-cream/70 flex items-center gap-2 font-mono text-sm">
                {customer.phone_number && <Phone size={14} className="text-cream/50" />}
                {customer.phone_number || '-'}
              </div>
              <div className="flex justify-center">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusBadgeColor(customer.status)}`}>
                  {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                </span>
              </div>
              <div className="text-cream/70 text-sm truncate" title={customer.notes}>
                {customer.notes || '-'}
              </div>
              {showActions && (
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={() => handleEdit(customer._id)}
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-all"
                    title="Edit Customer"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(customer._id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                    title="Delete Customer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>
          )) : (
            <div className="p-8 text-center text-cream/60">
              {searchQuery ? 'No customers found matching your search' : 'No customers found'}
            </div>
          )}
        </div>
      </div>

      {/* Add Customer Modal */}
      <AddCustomerModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleSaveCustomer}
      />

      {/* Edit Customer Modal */}
      <EditCustomerModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedCustomer(null);
        }}
        onSave={handleUpdateCustomer}
        customer={selectedCustomer}
      />
    </div>
  );
};

export default Customers;
