import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import type { IRecurring } from "../../../models/Recurring";

// Extended interface for display purposes
interface RecurringDisplayData extends Omit<IRecurring, '_id' | 'project_id' | 'customer_id' | 'created_at' | 'updated_at'> {
  _id: string;
  project_id: string;
  customer_id: string;
  customer_name?: string;
  project_name?: string;
  created_at: Date;
  updated_at: Date;
}

const ProjectRecurring: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Sample recurring data using the model interface
  const [recurringData] = useState<RecurringDisplayData[]>([
    {
      _id: "1",
      project_id: id || "1",
      customer_id: "cust_001",
      customer_name: "ABC Corp",
      plan_name: "Premium Plan",
      amount: 500,
      frequency: "monthly",
      status: "active",
      start_date: new Date('2024-01-15'),
      next_billing_date: new Date('2024-11-12'),
      billing_day: 12,
      auto_renew: true,
      payment_method: "Credit Card",
      project_name: "E-commerce Website",
      created_at: new Date('2024-01-15'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: "2",
      project_id: id || "1",
      customer_id: "cust_002",
      customer_name: "XYZ Ltd",
      plan_name: "Basic Plan",
      amount: 200,
      frequency: "monthly",
      status: "active",
      start_date: new Date('2024-02-01'),
      next_billing_date: new Date('2024-11-15'),
      billing_day: 15,
      auto_renew: true,
      payment_method: "Bank Transfer",
      project_name: "E-commerce Website",
      created_at: new Date('2024-02-01'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: "3",
      project_id: id || "1",
      customer_id: "cust_003",
      customer_name: "Tech Solutions",
      plan_name: "Enterprise Plan",
      amount: 1000,
      frequency: "monthly",
      status: "pending",
      start_date: new Date('2024-03-01'),
      next_billing_date: new Date('2024-11-20'),
      billing_day: 20,
      auto_renew: false,
      payment_method: "PayPal",
      project_name: "E-commerce Website",
      created_at: new Date('2024-03-01'),
      updated_at: new Date('2024-10-22')
    }
  ]);

  // Calculate stats from actual data
  const stats = {
    totalRecurringAmount: recurringData.filter(item => item.status === 'active').reduce((sum, item) => sum + item.amount, 0),
    activeRecurringPlans: recurringData.filter(item => item.status === 'active').length,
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

  const [searchQuery, setSearchQuery] = useState("");

  // Filter data based on search
  const filteredData = recurringData.filter(item =>
    (item.customer_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.plan_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.frequency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-black via-gray to-black text-white p-8" style={{ fontFamily: 'var(--font-Poppins)' }}>
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(`/admin/projects/edit/${id}`)}
          className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>← project 1</span>
        </button>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-parrot mb-2">Monthly Recurring Details</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-sm text-white/70 mb-1">Total Recurring Amount</p>
          <h2 className="text-xl font-semibold text-parrot">${stats.totalRecurringAmount.toLocaleString()}</h2>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-sm text-white/70 mb-1">Active Recurring Plans</p>
          <h2 className="text-xl font-semibold text-parrot">{stats.activeRecurringPlans}</h2>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-sm text-white/70 mb-1">Average Deal Value</p>
          <h2 className="text-xl font-semibold text-parrot">${stats.averageDealValue}</h2>
        </div>
        <div className="bg-black/40 border border-gray/40 rounded-xl p-4 text-center">
          <p className="text-sm text-white/70 mb-1">Churn Rate</p>
          <h2 className="text-xl font-semibold text-parrot">{stats.churnRate}%</h2>
        </div>
      </div>

      {/* Recurring Revenue Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md overflow-hidden">
        <div className="p-6 border-b border-gray/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white/90">Recurring Revenue Table</h3>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-black/40 border border-gray/30 rounded-xl pl-10 pr-4 py-2 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none transition-all"
                />
              </div>
              <button className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-xl text-sm hover:bg-parrot/30 transition-colors">
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-8 gap-4 p-4 border-b border-gray/30 bg-gray/20">
          <div className="text-white/90 font-medium text-sm">Client</div>
          <div className="text-white/90 font-medium text-sm">Plan</div>
          <div className="text-white/90 font-medium text-sm">Amount</div>
          <div className="text-white/90 font-medium text-sm">Frequency</div>
          <div className="text-white/90 font-medium text-sm">Status</div>
          <div className="text-white/90 font-medium text-sm">Next Billing</div>
          <div className="text-white/90 font-medium text-sm">Auto Renew</div>
          <div className="text-white/90 font-medium text-sm">Actions</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray/20">
          {filteredData.length > 0 ? filteredData.map((item) => (
            <div key={item._id} className="grid grid-cols-8 gap-4 p-4 hover:bg-gray/10 transition-all duration-200">
              <div className="text-white/90 font-medium">{item.customer_name || 'N/A'}</div>
              <div className="text-white/70">{item.plan_name}</div>
              <div className="text-parrot font-medium">${item.amount}</div>
              <div className="text-white/70 capitalize">{item.frequency}</div>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>
              <div className="text-white/70">{new Date(item.next_billing_date).toLocaleDateString()}</div>
              <div className="text-white/70">
                <span className={`inline-block px-2 py-1 rounded text-xs ${
                  item.auto_renew 
                    ? 'bg-green-500/20 text-green-300' 
                    : 'bg-gray-500/20 text-gray-300'
                }`}>
                  {item.auto_renew ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex gap-2">
                {item.status === 'active' && (
                  <button className="text-yellow-400 hover:text-yellow-300 text-xs px-2 py-1 bg-yellow-500/10 rounded">
                    Pause
                  </button>
                )}
                {item.status === 'paused' && (
                  <button className="text-green-400 hover:text-green-300 text-xs px-2 py-1 bg-green-500/10 rounded">
                    Resume
                  </button>
                )}
                {item.status === 'pending' && (
                  <button className="text-blue-400 hover:text-blue-300 text-xs px-2 py-1 bg-blue-500/10 rounded">
                    Activate
                  </button>
                )}
              </div>
            </div>
          )) : (
            <div className="p-8 text-center text-white/60">
              No recurring plans found matching your search
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectRecurring;
