import React, { useState } from 'react';
import SalesLayout from '../SalesLayout';
import { Search, Filter } from 'lucide-react';

// Mock sales data
const mockSalesData = [
  {
    id: 1,
    customer_name: "John Smith",
    business_name: "Tech Solutions Inc",
    number: "+1 (555) 123-4567",
    amount: "$15,000",
    status: "Completed",
    date: "2024-10-20"
  },
  {
    id: 2,
    customer_name: "Sarah Johnson",
    business_name: "Digital Marketing Pro",
    number: "+1 (555) 234-5678",
    amount: "$8,500",
    status: "Pending",
    date: "2024-10-18"
  },
  {
    id: 3,
    customer_name: "Mike Davis",
    business_name: "E-commerce Experts",
    number: "+1 (555) 345-6789",
    amount: "$22,000",
    status: "Completed",
    date: "2024-10-15"
  },
  {
    id: 4,
    customer_name: "Emily Wilson",
    business_name: "Startup Innovations",
    number: "+1 (555) 456-7890",
    amount: "$12,750",
    status: "In Progress",
    date: "2024-10-22"
  },
  {
    id: 5,
    customer_name: "David Brown",
    business_name: "Healthcare Systems",
    number: "+1 (555) 567-8901",
    amount: "$18,300",
    status: "Completed",
    date: "2024-10-10"
  },
  {
    id: 6,
    customer_name: "Lisa Anderson",
    business_name: "Financial Services Co",
    number: "+1 (555) 678-9012",
    amount: "$9,200",
    status: "Pending",
    date: "2024-10-19"
  },
  {
    id: 7,
    customer_name: "Robert Johnson",
    business_name: "Education Platform",
    number: "+1 (555) 789-0123",
    amount: "$14,600",
    status: "In Progress",
    date: "2024-10-17"
  },
  {
    id: 8,
    customer_name: "Jennifer cream",
    business_name: "Marketing Agency",
    number: "+1 (555) 890-1234",
    amount: "$11,400",
    status: "Completed",
    date: "2024-10-12"
  },
  {
    id: 9,
    customer_name: "Michael Garcia",
    business_name: "Construction Corp",
    number: "+1 (555) 901-2345",
    amount: "$25,800",
    status: "Pending",
    date: "2024-10-21"
  },
  {
    id: 10,
    customer_name: "Amanda Taylor",
    business_name: "Retail Solutions",
    number: "+1 (555) 012-3456",
    amount: "$7,900",
    status: "Completed",
    date: "2024-10-14"
  }
];

const SalesMySales: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [salesData, setSalesData] = useState(mockSalesData);
  const [filteredData, setFilteredData] = useState(mockSalesData);
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);

  // Handle status update
  const handleStatusUpdate = async (saleId: number, newStatus: string) => {
    setUpdatingStatus(saleId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update the sales data
      const updatedSalesData = salesData.map(sale =>
        sale.id === saleId ? { ...sale, status: newStatus } : sale
      );
      setSalesData(updatedSalesData);
      
      console.log(`Updated sale ${saleId} status to ${newStatus}`);
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status. Please try again.');
    } finally {
      setUpdatingStatus(null);
    }
  };

  // Filter data based on search and status
  React.useEffect(() => {
    let filtered = salesData;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(sale =>
        sale.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.number.includes(searchTerm) ||
        sale.amount.includes(searchTerm)
      );
    }

    // Apply status filter
    if (statusFilter !== 'All') {
      filtered = filtered.filter(sale => sale.status === statusFilter);
    }

    setFilteredData(filtered);
  }, [searchTerm, statusFilter, salesData]);

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-cream/20 text-cream border border-cream/30';
      case 'Pending':
        return 'bg-orange-400/20 text-orange-400 border border-orange-400/30';
      case 'In Progress':
        return 'bg-blue-400/20 text-blue-400 border border-blue-400/30';
      case 'Cancelled':
        return 'bg-red-400/20 text-red-400 border border-red-400/30';
      default:
        return 'bg-gray-400/20 text-gray-400 border border-gray-400/30';
    }
  };

  // Calculate totals
  const totalAmount = filteredData.reduce((sum, sale) => {
    const amount = parseFloat(sale.amount.replace(/[$,]/g, ''));
    return sum + amount;
  }, 0);

  const completedSales = filteredData.filter(sale => sale.status === 'Completed').length;
  const pendingSales = filteredData.filter(sale => sale.status === 'Pending').length;

  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="My Sales Performance"
    >
      {/* Summary Statistics */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-black/40 border border-cream/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-cream text-2xl font-bold mb-1">${totalAmount.toLocaleString()}</h3>
          <p className="text-cream/70 text-sm">total sales</p>
        </div>
        <div className="bg-black/40 border border-blue-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-blue-400 text-2xl font-bold mb-1">{completedSales}</h3>
          <p className="text-cream/70 text-sm">completed</p>
        </div>
        <div className="bg-black/40 border border-orange-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-orange-400 text-2xl font-bold mb-1">{pendingSales}</h3>
          <p className="text-cream/70 text-sm">pending</p>
        </div>
        <div className="bg-black/40 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-purple-400 text-2xl font-bold mb-1">{filteredData.length}</h3>
          <p className="text-cream/70 text-sm">total records</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cream/50" size={20} />
          <input
            type="text"
            placeholder="Search sales..."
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
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cream/50 pointer-events-none" size={16} />
        </div>
      </div>

      {/* My Sales Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <h3 className="text-lg font-medium text-cream/90 mb-6">my sales</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray/30">
                <th className="text-left text-cream/70 text-sm font-medium pb-4">customer_name</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">business_name</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">number</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">amount</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">status</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">date</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((sale) => (
                <tr key={sale.id} className="border-b border-gray/20 hover:bg-gray/10 transition-colors">
                  <td className="py-4 text-cream/90 font-medium">{sale.customer_name}</td>
                  <td className="py-4 text-cream/80">{sale.business_name}</td>
                  <td className="py-4 text-cream/70">{sale.number}</td>
                  <td className="py-4 text-cream font-semibold">{sale.amount}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(sale.status)}`}>
                      {sale.status}
                    </span>
                  </td>
                  <td className="py-4 text-cream/70">{sale.date}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <select
                        value={sale.status}
                        onChange={(e) => handleStatusUpdate(sale.id, e.target.value)}
                        disabled={updatingStatus === sale.id}
                        className="text-xs bg-black/40 border border-gray/40 rounded px-2 py-1 text-cream focus:outline-none focus:border-cream/50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      {updatingStatus === sale.id && (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-cream"></div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8 text-cream/50">
              No sales found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesMySales;
