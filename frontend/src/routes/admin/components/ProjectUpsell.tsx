import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { IUpsell } from "../../../models/Upsell";

// Extended interface for display purposes
interface UpsellDisplayData extends Omit<IUpsell, '_id' | 'project_id' | 'created_at' | 'updated_at'> {
  _id: string;
  project_id: string;
  service_name?: string;
  project_name?: string;
  created_at: Date;
  updated_at: Date;
}

const ProjectUpsell: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Sample upsell data using the model interface
  const [upsellData] = useState<UpsellDisplayData[]>([
    {
      _id: "1",
      project_id: id || "1",
      amount: 2000,
      payment_status: 'paid',
      payment_date: new Date('2024-10-15'),
      comments: 'SEO Optimization package',
      service_name: "SEO Optimization",
      project_name: "E-commerce Website",
      created_at: new Date('2024-10-01'),
      updated_at: new Date('2024-10-15')
    },
    {
      _id: "2",
      project_id: id || "1",
      amount: 5000,
      payment_status: 'pending',
      comments: 'Mobile App Development add-on',
      service_name: "Mobile App Development",
      project_name: "E-commerce Website",
      created_at: new Date('2024-10-05'),
      updated_at: new Date('2024-10-05')
    },
    {
      _id: "3",
      project_id: id || "1",
      amount: 3000,
      payment_status: 'paid',
      payment_date: new Date('2024-10-20'),
      comments: 'Digital Marketing campaign',
      service_name: "Digital Marketing",
      project_name: "E-commerce Website",
      created_at: new Date('2024-10-10'),
      updated_at: new Date('2024-10-20')
    },
    {
      _id: "4",
      project_id: id || "1",
      amount: 1000,
      payment_status: 'failed',
      comments: 'Maintenance Package - payment failed',
      service_name: "Maintenance Package",
      project_name: "E-commerce Website",
      created_at: new Date('2024-10-12'),
      updated_at: new Date('2024-10-18')
    },
    {
      _id: "5",
      project_id: id || "1",
      amount: 500,
      payment_status: 'pending',
      comments: 'Analytics and tracking setup',
      service_name: "Analytics Setup",
      project_name: "E-commerce Website",
      created_at: new Date('2024-10-14'),
      updated_at: new Date('2024-10-14')
    }
  ]);

  // Calculate totals
  const totals = {
    totalAmount: upsellData.reduce((sum, item) => sum + item.amount, 0),
    paidAmount: upsellData.filter(item => item.payment_status === 'paid').reduce((sum, item) => sum + item.amount, 0),
    pendingAmount: upsellData.filter(item => item.payment_status === 'pending').reduce((sum, item) => sum + item.amount, 0),
    failedAmount: upsellData.filter(item => item.payment_status === 'failed').reduce((sum, item) => sum + item.amount, 0)
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-500/20 text-green-300 border border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30';
      case 'failed': return 'bg-red-500/20 text-red-300 border border-red-500/30';
      case 'refunded': return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border border-gray-500/30';
    }
  };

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
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-parrot mb-2">Upsell Detail</h1>
          <div className="flex gap-4">
            <button className="bg-parrot/20 text-parrot border border-parrot/40 px-6 py-3 rounded-xl font-medium hover:bg-parrot/30 transition-colors">
              Add New Upsell
            </button>
            <button className="bg-gray/20 text-white/70 border border-gray/40 px-6 py-3 rounded-xl font-medium hover:bg-gray/30 transition-colors">
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Upsell Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-7 gap-4 p-4 border-b border-gray/30 bg-gray/20">
          <div className="text-white/90 font-medium text-sm">Service</div>
          <div className="text-white/90 font-medium text-sm">Amount</div>
          <div className="text-white/90 font-medium text-sm">Status</div>
          <div className="text-white/90 font-medium text-sm">Payment Date</div>
          <div className="text-white/90 font-medium text-sm">Created</div>
          <div className="text-white/90 font-medium text-sm">Comments</div>
          <div className="text-white/90 font-medium text-sm">Actions</div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-gray/20">
          {upsellData.map((item) => (
            <div key={item._id} className="grid grid-cols-7 gap-4 p-4 hover:bg-gray/10 transition-all duration-200">
              <div className="text-white/90">{item.service_name || 'N/A'}</div>
              <div className="text-parrot font-medium">${item.amount.toLocaleString()}</div>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.payment_status)}`}>
                  {item.payment_status.charAt(0).toUpperCase() + item.payment_status.slice(1)}
                </span>
              </div>
              <div className="text-white/70">
                {item.payment_date ? new Date(item.payment_date).toLocaleDateString() : 'N/A'}
              </div>
              <div className="text-white/70">
                {new Date(item.created_at).toLocaleDateString()}
              </div>
              <div className="text-white/70 text-sm truncate" title={item.comments}>
                {item.comments || 'No comments'}
              </div>
              <div className="flex gap-2">
                {item.payment_status === 'pending' && (
                  <button className="text-green-400 hover:text-green-300 text-xs px-2 py-1 bg-green-500/10 rounded">
                    Mark Paid
                  </button>
                )}
                {item.payment_status === 'failed' && (
                  <button className="text-blue-400 hover:text-blue-300 text-xs px-2 py-1 bg-blue-500/10 rounded">
                    Retry
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Section */}
        <div className="border-t border-gray/30 bg-gray/10">
          <div className="p-4">
            <div className="text-right text-sm text-white/70 mb-4">
              All upsells + new upsell + sale amount + recurring amount
            </div>
            
            {/* Totals Row */}
            <div className="grid grid-cols-4 gap-6 font-semibold">
              <div className="text-center">
                <div className="text-white/70 text-sm mb-1">Total Amount</div>
                <div className="text-parrot text-lg">${totals.totalAmount.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-white/70 text-sm mb-1">Paid</div>
                <div className="text-green-400 text-lg">${totals.paidAmount.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-white/70 text-sm mb-1">Pending</div>
                <div className="text-yellow-400 text-lg">${totals.pendingAmount.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-white/70 text-sm mb-1">Failed</div>
                <div className="text-red-400 text-lg">${totals.failedAmount.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProjectUpsell;
