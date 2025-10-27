import React, { useState } from "react";
import SalesLayout from "../SalesLayout";
import { X, ChevronDown, MessageSquare, Check, Filter, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Available meeting types
const meetingTypes = [
  "Call",
  "Demo", 
  "Presentation",
  "Follow-up"
];

// Available meeting status options
const meetingStatusOptions = [
  "Scheduled",
  "Done",
  "Rescheduled",
  "Canceled"
];

// Available customer stages
const customerStages = [
  "Prospect",
  "Lead",
  "Customer",
  "Inactive"
];

// Mock data for customers & meetings
const mockCustomersData = [
  {
    id: 1,
    customerName: "Twister Sports",
    contactPerson: "Avery Quinn",
    email: "avery@twistersports.com",
    phone: "+1 (555) 123-4567",
    emailPhone: "avery@twistersports.com / +1 (555) 123-4567", // Keep for backward compatibility
    service: "Web Development",
    nextMeetingDate: "2024-10-26",
    meetingType: "Demo",
    meetingStatus: "Scheduled",
    lastContacted: "2024-10-20",
    customerStage: "Lead",
    notes: "Initial contact made, very interested in our web development services. Looking for e-commerce solution.",
    files: ["proposal_v1.pdf", "requirements.docx"],
    comments: [
      { id: 1, text: "Initial contact made, very interested in our services", timestamp: "2024-10-20 10:30" },
      { id: 2, text: "Scheduled demo for next week", timestamp: "2024-10-21 14:15" }
    ]
  },
  {
    id: 2,
    customerName: "Zenbyte Systems",
    contactPerson: "Jordan Blake",
    email: "jordan@zenbyte.com",
    phone: "+1 (555) 234-5678",
    emailPhone: "jordan@zenbyte.com / +1 (555) 234-5678",
    service: "Mobile App Development",
    nextMeetingDate: "2024-10-25",
    meetingType: "Presentation",
    meetingStatus: "Scheduled",
    lastContacted: "2024-10-22",
    customerStage: "Lead",
    notes: "Enterprise client looking for custom mobile solution. Budget approved, decision pending.",
    files: ["mobile_proposal.pdf"],
    comments: [
      { id: 1, text: "Proposal sent, waiting for feedback", timestamp: "2024-10-22 09:00" }
    ]
  },
  {
    id: 3,
    customerName: "Bluemart",
    contactPerson: "Hannah Kim",
    email: "hannah@bluemart.com",
    phone: "+1 (555) 345-6789",
    emailPhone: "hannah@bluemart.com / +1 (555) 345-6789",
    service: "E-commerce Platform",
    nextMeetingDate: "2024-11-02",
    meetingType: "Follow-up",
    meetingStatus: "Rescheduled",
    lastContacted: "2024-10-19",
    customerStage: "Prospect",
    notes: "Price concerns raised, need to adjust proposal. Competitor comparison requested.",
    files: ["comparison_chart.xlsx"],
    comments: [
      { id: 1, text: "Price concerns raised, need to adjust proposal", timestamp: "2024-10-19 16:45" }
    ]
  },
  {
    id: 4,
    customerName: "Alto Solutions",
    contactPerson: "Seb Novak",
    email: "seb@altosolutions.com",
    phone: "+1 (555) 456-7890",
    emailPhone: "seb@altosolutions.com / +1 (555) 456-7890",
    service: "Cloud Migration",
    nextMeetingDate: "2024-10-28",
    meetingType: "Call",
    meetingStatus: "Scheduled",
    lastContacted: "2024-10-18",
    customerStage: "Customer",
    notes: "Existing customer looking to expand services. Waiting for decision maker approval.",
    files: ["migration_plan.pdf", "timeline.docx"],
    comments: [
      { id: 1, text: "Waiting for decision maker approval", timestamp: "2024-10-18 11:20" }
    ]
  },
  {
    id: 5,
    customerName: "TechFlow Inc",
    contactPerson: "Maria Rodriguez",
    email: "maria@techflow.com",
    phone: "+1 (555) 567-8901",
    emailPhone: "maria@techflow.com / +1 (555) 567-8901",
    service: "Digital Marketing",
    nextMeetingDate: "2024-09-15",
    meetingType: "Call",
    meetingStatus: "Done",
    lastContacted: "2024-09-15",
    customerStage: "Inactive",
    notes: "Lost interest after initial discussion. No response to follow-up attempts.",
    files: [],
    comments: [
      { id: 1, text: "No response to multiple follow-up attempts", timestamp: "2024-09-20 10:00" }
    ]
  }
];


const SalesDash: React.FC = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("all");
  const [customers, setCustomers] = useState(mockCustomersData);
  const [openStatusDropdown, setOpenStatusDropdown] = useState<number | null>(null);
  const [openMeetingTypeDropdown, setOpenMeetingTypeDropdown] = useState<number | null>(null);
  const [openStageDropdown, setOpenStageDropdown] = useState<number | null>(null);
  const [showCommentsModal, setShowCommentsModal] = useState<number | null>(null);
  const [newComment, setNewComment] = useState("");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showCustomerDetails, setShowCustomerDetails] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);


  // Helper function to get meeting status color
  const getMeetingStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-600 text-white';
      case 'Done': return 'bg-green-600 text-white';
      case 'Rescheduled': return 'bg-yellow-600 text-black';
      case 'Canceled': return 'bg-red-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  // Helper function to get meeting type color
  const getMeetingTypeColor = (type: string) => {
    switch (type) {
      case 'Call': return 'bg-blue-500 text-white';
      case 'Demo': return 'bg-purple-500 text-white';
      case 'Presentation': return 'bg-indigo-500 text-white';
      case 'Follow-up': return 'bg-orange-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  // Helper function to get customer stage color
  const getCustomerStageColor = (stage: string) => {
    switch (stage) {
      case 'Prospect': return 'bg-yellow-500 text-black';
      case 'Lead': return 'bg-blue-500 text-white';
      case 'Customer': return 'bg-green-500 text-white';
      case 'Inactive': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  // Handle meeting status change
  const handleMeetingStatusChange = (customerId: number, newStatus: string) => {
    setCustomers(prevCustomers => 
      prevCustomers.map(customer => 
        customer.id === customerId ? { ...customer, meetingStatus: newStatus } : customer
      )
    );
    setOpenStatusDropdown(null);
  };

  // Handle meeting type change
  const handleMeetingTypeChange = (customerId: number, newType: string) => {
    setCustomers(prevCustomers => 
      prevCustomers.map(customer => 
        customer.id === customerId ? { ...customer, meetingType: newType } : customer
      )
    );
    setOpenMeetingTypeDropdown(null);
  };

  // Handle customer stage change
  const handleCustomerStageChange = (customerId: number, newStage: string) => {
    setCustomers(prevCustomers => 
      prevCustomers.map(customer => 
        customer.id === customerId ? { ...customer, customerStage: newStage } : customer
      )
    );
    setOpenStageDropdown(null);
  };

  // Handle adding new comment
  const handleAddComment = (customerId: number) => {
    if (!newComment.trim()) return;
    
    const newCommentObj = {
      id: Date.now(),
      text: newComment.trim(),
      timestamp: new Date().toLocaleString()
    };

    setCustomers(prevCustomers => 
      prevCustomers.map(customer => 
        customer.id === customerId 
          ? { ...customer, comments: [...customer.comments, newCommentObj] }
          : customer
      )
    );
    setNewComment("");
  };

  // Filter customers based on view
  const getFilteredCustomers = () => {
    const today = new Date();
    const sevenDaysFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    switch (activeView) {
      case 'my-customers':
        return customers.filter(customer => customer.contactPerson === 'Me'); // In real app, filter by current user
      case 'upcoming':
        return customers.filter(customer => {
          const meetingDate = new Date(customer.nextMeetingDate);
          return meetingDate >= today && meetingDate <= sevenDaysFromNow && customer.meetingStatus !== 'Done';
        });
      case 'inactive':
        return customers.filter(customer => {
          const lastContactDate = new Date(customer.lastContacted);
          return lastContactDate < thirtyDaysAgo;
        });
      default:
        return customers;
    }
  };


  // Handle opening customer details
  const handleCustomerClick = (customer: any) => {
    setSelectedCustomer(customer);
    setShowCustomerDetails(true);
  };

  // Handle closing customer details
  const handleCloseCustomerDetails = () => {
    setShowCustomerDetails(false);
    setSelectedCustomer(null);
  };

  // Get view display name
  const getViewDisplayName = () => {
    switch (activeView) {
      case 'all': return 'All Customers';
      case 'my-customers': return 'My Customers';
      case 'upcoming': return 'Upcoming Meetings (7 days)';
      case 'inactive': return 'Inactive >30 days';
      default: return 'All Customers';
    }
  };

  // Close modals when clicking outside
  const handleCloseModals = () => {
    setOpenStatusDropdown(null);
    setOpenMeetingTypeDropdown(null);
    setOpenStageDropdown(null);
    setShowCommentsModal(null);
    setShowFilterDropdown(false);
  };

  return (
    <SalesLayout 
      title="My Customers & Meetings"
      subtitle="Manage customer details and meeting schedules"
    >
      <div className="flex gap-6 h-full">
        {/* Main Content */}
        <div className="flex-1">
          {/* Filter and Add Customer Controls */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray/20">
            <div className="flex items-center gap-4">
              {/* Filter Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                  className="flex items-center gap-2 bg-black/40 border border-gray/30 rounded-lg px-4 py-2 text-cream hover:border-cream/50 transition-colors"
                >
                  <Filter size={16} />
                  <span className="text-sm">{getViewDisplayName()}</span>
                  <ChevronDown size={14} />
                </button>
                
                {/* Filter Dropdown Menu */}
                {showFilterDropdown && (
                  <div className="absolute top-full left-0 mt-1 bg-black/90 border border-gray/30 rounded-lg shadow-lg z-10 min-w-48">
                    <button
                      onClick={() => {
                        setActiveView("all");
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray/20 transition-colors ${
                        activeView === "all" ? 'bg-gray/10 text-cream' : 'text-cream/80'
                      }`}
                    >
                      All Customers
                    </button>
                    <button
                      onClick={() => {
                        setActiveView("my-customers");
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray/20 transition-colors ${
                        activeView === "my-customers" ? 'bg-gray/10 text-cream' : 'text-cream/80'
                      }`}
                    >
                      My Customers
                    </button>
                    <button
                      onClick={() => {
                        setActiveView("upcoming");
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray/20 transition-colors ${
                        activeView === "upcoming" ? 'bg-gray/10 text-cream' : 'text-cream/80'
                      }`}
                    >
                      Upcoming Meetings (7 days)
                    </button>
                    <button
                      onClick={() => {
                        setActiveView("inactive");
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray/20 transition-colors ${
                        activeView === "inactive" ? 'bg-gray/10 text-cream' : 'text-cream/80'
                      }`}
                    >
                      Inactive &gt;30 days
                    </button>
                  </div>
                )}
              </div>
              
              <div className="text-cream/60 text-sm">
                {getFilteredCustomers().length} records
              </div>
            </div>

            {/* Add Customer Button */}
            <button
              onClick={() => navigate("/sales/customers/add")}
              className="flex items-center gap-2 bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 hover:border-cream/60 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            >
              <UserPlus size={16} />
              Add Customer
            </button>
          </div>

          {/* Customers & Meetings Table */}
          <div>
            
            <div className="bg-black/40 border border-gray/30 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray/10">
                  <tr>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Customer Name</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Contact Person</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Email</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Service</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Next Meeting</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Meeting Type</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Stage</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Last Contact</th>
                    <th className="text-left p-3 text-cream/70 text-sm font-medium">Comments</th>
                  </tr>
                </thead>
                <tbody>
                  {getFilteredCustomers().map((customer) => (
                    <tr key={customer.id} className="border-t border-gray/20 hover:bg-gray/5">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-cream/20 rounded border-l-4 border-cream flex items-center justify-center">
                            <span className="text-cream text-xs font-medium">{customer.customerName.charAt(0)}</span>
                          </div>
                          <div>
                            <button
                              onClick={() => handleCustomerClick(customer)}
                              className="text-cream font-medium text-sm hover:text-cream/80 transition-colors cursor-pointer text-left"
                            >
                              {customer.customerName}
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-cream text-sm">{customer.contactPerson}</div>
                        <div className="text-cream/60 text-xs">{customer.phone}</div>
                      </td>
                      <td className="p-3">
                        <div className="text-cream text-sm">{customer.email}</div>
                      </td>
                      <td className="p-3 text-cream/80 text-sm">{customer.service}</td>
                      <td className="p-3 text-cream text-sm">
                        {new Date(customer.nextMeetingDate).toLocaleDateString()}
                      </td>
                      <td className="p-3 relative">
                        <button
                          onClick={() => setOpenMeetingTypeDropdown(openMeetingTypeDropdown === customer.id ? null : customer.id)}
                          className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 hover:opacity-80 transition-opacity ${getMeetingTypeColor(customer.meetingType)}`}
                        >
                          {customer.meetingType}
                          <ChevronDown size={12} />
                        </button>
                        
                        {/* Meeting Type Dropdown */}
                        {openMeetingTypeDropdown === customer.id && (
                          <div className="absolute top-full left-0 mt-1 bg-black/90 border border-gray/30 rounded-lg shadow-lg z-10 min-w-32">
                            {meetingTypes.map((type) => (
                              <button
                                key={type}
                                onClick={() => handleMeetingTypeChange(customer.id, type)}
                                className={`w-full text-left px-3 py-2 text-xs hover:bg-gray/20 transition-colors ${
                                  type === customer.meetingType ? 'bg-gray/10 text-cream' : 'text-cream/80'
                                }`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="p-3 relative">
                        <button
                          onClick={() => setOpenStatusDropdown(openStatusDropdown === customer.id ? null : customer.id)}
                          className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 hover:opacity-80 transition-opacity ${getMeetingStatusColor(customer.meetingStatus)}`}
                        >
                          {customer.meetingStatus}
                          <ChevronDown size={12} />
                        </button>
                        
                        {/* Meeting Status Dropdown */}
                        {openStatusDropdown === customer.id && (
                          <div className="absolute top-full left-0 mt-1 bg-black/90 border border-gray/30 rounded-lg shadow-lg z-10 min-w-32">
                            {meetingStatusOptions.map((status) => (
                              <button
                                key={status}
                                onClick={() => handleMeetingStatusChange(customer.id, status)}
                                className={`w-full text-left px-3 py-2 text-xs hover:bg-gray/20 transition-colors ${
                                  status === customer.meetingStatus ? 'bg-gray/10 text-cream' : 'text-cream/80'
                                }`}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="p-3 relative">
                        <button
                          onClick={() => setOpenStageDropdown(openStageDropdown === customer.id ? null : customer.id)}
                          className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 hover:opacity-80 transition-opacity ${getCustomerStageColor(customer.customerStage)}`}
                        >
                          {customer.customerStage}
                          <ChevronDown size={12} />
                        </button>
                        
                        {/* Customer Stage Dropdown */}
                        {openStageDropdown === customer.id && (
                          <div className="absolute top-full left-0 mt-1 bg-black/90 border border-gray/30 rounded-lg shadow-lg z-10 min-w-32">
                            {customerStages.map((stage) => (
                              <button
                                key={stage}
                                onClick={() => handleCustomerStageChange(customer.id, stage)}
                                className={`w-full text-left px-3 py-2 text-xs hover:bg-gray/20 transition-colors ${
                                  stage === customer.customerStage ? 'bg-gray/10 text-cream' : 'text-cream/80'
                                }`}
                              >
                                {stage}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="p-3 text-cream text-sm">
                        {new Date(customer.lastContacted).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <button 
                          onClick={() => setShowCommentsModal(customer.id)}
                          className="text-cream/60 hover:text-cream relative"
                          title="View/Add Comments & Notes"
                        >
                          <MessageSquare size={16} />
                          {customer.comments.length > 0 && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full text-xs text-white flex items-center justify-center">
                              {customer.comments.length}
                            </span>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* Comments Modal */}
      {showCommentsModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={handleCloseModals}
        >
          <div 
            className="bg-black/90 border border-gray/30 rounded-lg p-6 w-96 max-h-96 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const customer = customers.find(c => c.id === showCommentsModal);
              if (!customer) return null;
              
              return (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-cream">
                      Notes & Comments - {customer.customerName}
                    </h3>
                    <button 
                      onClick={() => setShowCommentsModal(null)}
                      className="text-cream/60 hover:text-cream"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Existing Comments */}
                  <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                    <h4 className="text-cream/80 text-sm font-medium">Comments History:</h4>
                    {customer.comments.map((comment) => (
                      <div key={comment.id} className="bg-gray/10 rounded-lg p-3">
                        <p className="text-cream/90 text-sm mb-1">{comment.text}</p>
                        <p className="text-cream/50 text-xs">{comment.timestamp}</p>
                      </div>
                    ))}
                    {customer.comments.length === 0 && (
                      <p className="text-cream/60 text-sm text-center py-4">No comments yet</p>
                    )}
                  </div>

                  {/* Add New Comment */}
                  <div className="border-t border-gray/20 pt-4">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment or update..."
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream text-sm resize-none focus:outline-none focus:border-cream/50"
                      rows={3}
                    />
                    <div className="flex justify-end gap-2 mt-3">
                      <button
                        onClick={() => setShowCommentsModal(null)}
                        className="px-4 py-2 text-cream/60 hover:text-cream text-sm transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          handleAddComment(customer.id);
                          if (!newComment.trim()) setShowCommentsModal(null);
                        }}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition-colors flex items-center gap-1"
                      >
                        <Check size={14} />
                        Add Comment
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}


      {/* Customer Details Modal */}
      {showCustomerDetails && selectedCustomer && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={handleCloseCustomerDetails}
        >
          <div 
            className="bg-black/90 border border-gray/30 rounded-lg p-6 w-[700px] max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-cream">Customer Details</h3>
              <button 
                onClick={handleCloseCustomerDetails}
                className="text-cream/60 hover:text-cream"
              >
                <X size={16} />
              </button>
            </div>

            {/* Customer Information */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Basic Information */}
              <div className="bg-gray/10 rounded-lg p-4">
                <h4 className="text-lg font-medium text-cream mb-3">Basic Information</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-cream/60 text-sm">Customer Name:</span>
                    <p className="text-cream font-medium">{selectedCustomer.customerName}</p>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Contact Person:</span>
                    <p className="text-cream font-medium">{selectedCustomer.contactPerson}</p>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Email:</span>
                    <p className="text-cream">{selectedCustomer.email || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Phone:</span>
                    <p className="text-cream">{selectedCustomer.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Service:</span>
                    <p className="text-cream">{selectedCustomer.service || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Meeting Information */}
              <div className="bg-gray/10 rounded-lg p-4">
                <h4 className="text-lg font-medium text-cream mb-3">Meeting Information</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-cream/60 text-sm">Next Meeting Date:</span>
                    <p className="text-cream">
                      {selectedCustomer.nextMeetingDate 
                        ? new Date(selectedCustomer.nextMeetingDate).toLocaleDateString()
                        : 'Not scheduled'
                      }
                    </p>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Meeting Type:</span>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getMeetingTypeColor(selectedCustomer.meetingType)}`}>
                        {selectedCustomer.meetingType}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Meeting Status:</span>
                    <div className="mt-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getMeetingStatusColor(selectedCustomer.meetingStatus)}`}>
                        {selectedCustomer.meetingStatus}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-cream/60 text-sm">Last Contacted:</span>
                    <p className="text-cream">
                      {new Date(selectedCustomer.lastContacted).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Stage and Files */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Customer Stage */}
              <div className="bg-gray/10 rounded-lg p-4">
                <h4 className="text-lg font-medium text-cream mb-3">Customer Stage</h4>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-2 rounded text-sm font-medium ${getCustomerStageColor(selectedCustomer.customerStage)}`}>
                    {selectedCustomer.customerStage}
                  </span>
                  <div className="text-cream/60 text-sm">
                    Current stage in sales pipeline
                  </div>
                </div>
              </div>

              {/* Files */}
              <div className="bg-gray/10 rounded-lg p-4">
                <h4 className="text-lg font-medium text-cream mb-3">Files & Attachments</h4>
                {selectedCustomer.files && selectedCustomer.files.length > 0 ? (
                  <div className="space-y-2">
                    {selectedCustomer.files.map((file: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-cream/80 text-sm">
                        <span>📄</span>
                        <span>{file}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-cream/60 text-sm">No files attached</p>
                )}
              </div>
            </div>

            {/* Notes */}
            {selectedCustomer.notes && (
              <div className="bg-gray/10 rounded-lg p-4 mb-6">
                <h4 className="text-lg font-medium text-cream mb-3">Customer Notes</h4>
                <p className="text-cream">{selectedCustomer.notes}</p>
              </div>
            )}

            {/* Comments History */}
            <div className="bg-gray/10 rounded-lg p-4 mb-6">
              <h4 className="text-lg font-medium text-cream mb-3">Comments History</h4>
              {selectedCustomer.comments && selectedCustomer.comments.length > 0 ? (
                <div className="space-y-3 max-h-40 overflow-y-auto">
                  {selectedCustomer.comments.map((comment: any) => (
                    <div key={comment.id} className="bg-gray/20 rounded-lg p-3">
                      <p className="text-cream/90 text-sm mb-1">{comment.text}</p>
                      <p className="text-cream/50 text-xs">{comment.timestamp}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-cream/60 text-sm">No comments yet</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => {
                  handleCloseCustomerDetails();
                  setShowCommentsModal(selectedCustomer.id);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-600/40 rounded text-sm font-medium transition-colors"
              >
                <MessageSquare size={14} />
                Add Comment
              </button>
              
              <button
                onClick={handleCloseCustomerDetails}
                className="px-6 py-2 bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 rounded text-sm font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Click outside handler for dropdowns */}
      {(openStatusDropdown || showFilterDropdown) && (
        <div 
          className="fixed inset-0 z-5" 
          onClick={handleCloseModals}
        />
      )}
    </SalesLayout>
  );
};

export default SalesDash;
