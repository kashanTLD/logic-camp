import React, { useState } from "react";
import SalesLayout from "../SalesLayout";
import { ArrowLeft, Upload, X, Check, FileText, Image as ImageIcon, File } from "lucide-react";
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

const AddCustomer: React.FC = () => {
  const navigate = useNavigate();
  const [customerCounter] = useState(1247); // Mock counter - in real app would come from backend
  const [customerData, setCustomerData] = useState({
    customerName: "",
    businessName: "",
    contactPerson: "",
    email: "",
    phone: "",
    service: "",
    createDate: new Date().toISOString().split('T')[0], // Auto-set to today
    nextMeetingDate: "",
    meetingType: "Call",
    meetingStatus: "Scheduled",
    customerStage: "Prospect"
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setCustomerData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle file upload
  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  // Handle drag and drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  // Remove file
  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Get file icon based on type
  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return <ImageIcon size={16} className="text-blue-400" />;
    } else if (file.type.includes('pdf') || file.type.includes('document')) {
      return <FileText size={16} className="text-red-400" />;
    } else {
      return <File size={16} className="text-gray-400" />;
    }
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Handle form submission
  const handleSubmit = () => {
    if (!customerData.customerName.trim() || !customerData.contactPerson.trim()) {
      alert("Please fill in required fields (Customer Name and Contact Person)");
      return;
    }

    // Here you would typically save to backend
    console.log("Customer Data:", customerData);
    console.log("Uploaded Files:", uploadedFiles);
    
    // Navigate back to main dashboard
    navigate("/sales/dashboard");
  };

  return (
    <SalesLayout 
      title="Add New Customer"
      subtitle="Create a new customer record with complete details"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/sales/dashboard")}
            className="flex items-center gap-2 text-cream/60 hover:text-cream transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {/* Main Form */}
        <div className="bg-black/40 border border-gray/30 rounded-lg p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Basic Information */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-cream">Basic Information</h3>
                  <div className="bg-cream/10 border border-cream/30 rounded-lg px-3 py-1">
                    <span className="text-cream/60 text-xs">Customer #</span>
                    <span className="text-cream font-semibold ml-1">{customerCounter}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Customer Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={customerData.customerName}
                      onChange={(e) => handleInputChange('customerName', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      placeholder="Enter customer name"
                    />
                  </div>

                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={customerData.businessName}
                      onChange={(e) => handleInputChange('businessName', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      placeholder="Enter business/company name"
                    />
                  </div>

                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Contact Person <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={customerData.contactPerson}
                      onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      placeholder="Enter contact person name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/80 text-sm font-medium mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={customerData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-cream/80 text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={customerData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Service
                    </label>
                    <input
                      type="text"
                      value={customerData.service}
                      onChange={(e) => handleInputChange('service', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      placeholder="Enter service type"
                    />
                  </div>

                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Create Date
                    </label>
                    <input
                      type="date"
                      value={customerData.createDate}
                      onChange={(e) => handleInputChange('createDate', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Meeting Information */}
              <div>
                <h3 className="text-lg font-semibold text-cream mb-4">Meeting Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Next Meeting Date
                    </label>
                    <input
                      type="date"
                      value={customerData.nextMeetingDate}
                      onChange={(e) => handleInputChange('nextMeetingDate', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cream/80 text-sm font-medium mb-2">
                        Meeting Type
                      </label>
                      <select
                        value={customerData.meetingType}
                        onChange={(e) => handleInputChange('meetingType', e.target.value)}
                        className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      >
                        {meetingTypes.map(type => (
                          <option key={type} value={type} className="bg-black text-cream">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-cream/80 text-sm font-medium mb-2">
                        Meeting Status
                      </label>
                      <select
                        value={customerData.meetingStatus}
                        onChange={(e) => handleInputChange('meetingStatus', e.target.value)}
                        className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                      >
                        {meetingStatusOptions.map(status => (
                          <option key={status} value={status} className="bg-black text-cream">
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream/80 text-sm font-medium mb-2">
                      Customer Stage
                    </label>
                    <select
                      value={customerData.customerStage}
                      onChange={(e) => handleInputChange('customerStage', e.target.value)}
                      className="w-full bg-gray/10 border border-gray/30 rounded-lg p-3 text-cream focus:outline-none focus:border-cream/50 transition-colors"
                    >
                      {customerStages.map(stage => (
                        <option key={stage} value={stage} className="bg-black text-cream">
                          {stage}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Files */}
            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <h3 className="text-lg font-semibold text-cream mb-4">Files & Attachments</h3>
                
                {/* Upload Area */}
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                    dragActive 
                      ? 'border-cream bg-cream/5' 
                      : 'border-gray/30 hover:border-cream/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload size={32} className="mx-auto text-cream/60 mb-3" />
                  <p className="text-cream/80 mb-2">Drag and drop files here, or click to select</p>
                  <p className="text-cream/60 text-sm mb-4">Supports: PDF, DOC, DOCX, Images, etc.</p>
                  
                  <input
                    type="file"
                    multiple
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 rounded-lg cursor-pointer transition-colors"
                  >
                    <Upload size={16} />
                    Choose Files
                  </label>
                </div>

                {/* Uploaded Files List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h4 className="text-cream/80 text-sm font-medium">Uploaded Files ({uploadedFiles.length})</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray/10 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            {getFileIcon(file)}
                            <div>
                              <p className="text-cream text-sm font-medium">{file.name}</p>
                              <p className="text-cream/60 text-xs">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFile(index)}
                            className="text-cream/60 hover:text-red-400 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray/20">
            <button
              onClick={() => navigate("/sales/dashboard")}
              className="px-6 py-3 text-cream/60 hover:text-cream transition-colors"
            >
              Cancel
            </button>
            
            <div className="flex gap-3">
              <button
                onClick={() => {
                  // Save as draft logic
                  console.log("Saved as draft");
                }}
                className="px-6 py-3 bg-gray/20 hover:bg-gray/30 text-cream border border-gray/40 rounded-lg transition-colors"
              >
                Save as Draft
              </button>
              
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-3 bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 rounded-lg font-medium transition-colors"
              >
                <Check size={16} />
                Create Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </SalesLayout>
  );
};

export default AddCustomer;
