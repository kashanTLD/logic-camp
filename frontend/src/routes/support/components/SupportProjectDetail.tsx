import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SupportLayout from "../SupportLayout";
import { ArrowLeft, Send, MessageCircle, Calendar, Users, Target, Briefcase, Plus, X, Upload, File, Trash2 } from "lucide-react";

// Mock project data - in real app this would come from API
const mockProjectData = {
  1: {
    id: 1,
    name: "E-commerce Platform",
    businessName: "ABC Corp",
    services: ["Web Development", "UI/UX Design", "Payment Integration"],
    goals: ["Increase Sales", "User Experience", "Mobile Optimization"],
    status: "active",
    description: "Complete e-commerce platform development with modern UI/UX design, secure payment integration, and mobile-responsive design. The project aims to increase online sales by 40% and improve user engagement.",
    startDate: "2024-09-15",
    endDate: "2024-12-15",
    progress: 65,
    teamMembers: ["John Doe", "Sarah Smith", "Mike Johnson"],
    clientContact: "Robert Wilson",
    clientEmail: "robert@abccorp.com",
    clientPhone: "+1 (555) 123-4567"
  },
  2: {
    id: 2,
    name: "Mobile App Development",
    businessName: "XYZ Ltd",
    services: ["Mobile Development", "API Integration", "Cloud Services"],
    goals: ["Market Expansion", "Customer Engagement", "Real-time Features"],
    status: "in_progress",
    description: "Native mobile application development for iOS and Android platforms with real-time features, push notifications, and cloud synchronization capabilities.",
    startDate: "2024-08-20",
    endDate: "2024-11-30",
    progress: 45,
    teamMembers: ["Alice Brown", "David Lee", "Emma Wilson"],
    clientContact: "Jennifer Davis",
    clientEmail: "jennifer@xyzltd.com",
    clientPhone: "+1 (555) 234-5678"
  },
  3: {
    id: 3,
    name: "Website Redesign",
    businessName: "Tech Solutions",
    services: ["Web Design", "SEO Optimization", "Performance Tuning"],
    goals: ["Brand Refresh", "Performance", "SEO Improvement"],
    status: "completed",
    description: "Complete website redesign with modern aesthetics, improved performance, and enhanced SEO optimization to boost search engine rankings and user experience.",
    startDate: "2024-07-01",
    endDate: "2024-09-30",
    progress: 100,
    teamMembers: ["Chris Taylor", "Lisa Anderson", "Mark Thompson"],
    clientContact: "Andrew Johnson",
    clientEmail: "andrew@techsolutions.com",
    clientPhone: "+1 (555) 345-6789"
  },
  4: {
    id: 4,
    name: "CRM Integration",
    businessName: "StartupCo",
    services: ["System Integration", "Data Migration", "Training"],
    goals: ["Process Automation", "Efficiency", "Data Centralization"],
    status: "planning",
    description: "Integration of existing systems with new CRM platform, including data migration, workflow automation, and comprehensive team training program.",
    startDate: "2024-11-01",
    endDate: "2025-02-28",
    progress: 15,
    teamMembers: ["Rachel Green", "Tom Wilson", "Kevin Brown"],
    clientContact: "Maria Garcia",
    clientEmail: "maria@startupco.com",
    clientPhone: "+1 (555) 456-7890"
  },
  5: {
    id: 5,
    name: "Cloud Migration",
    businessName: "Enterprise Corp",
    services: ["Cloud Solutions", "DevOps", "Security Implementation"],
    goals: ["Scalability", "Cost Reduction", "Security Enhancement"],
    status: "active",
    description: "Migration of on-premise infrastructure to cloud platform with enhanced security measures, automated deployment pipelines, and cost optimization strategies.",
    startDate: "2024-10-01",
    endDate: "2025-03-31",
    progress: 30,
    teamMembers: ["Alex Johnson", "Nina Patel", "Steve Rogers"],
    clientContact: "Michael Brown",
    clientEmail: "michael@enterprisecorp.com",
    clientPhone: "+1 (555) 567-8901"
  }
};

// Mock discussion data
const mockDiscussions = [
  {
    id: 1,
    author: "John Doe",
    role: "Developer",
    message: "I've completed the user authentication module. The login and registration flows are working perfectly. Ready for testing.",
    timestamp: "2024-10-24 14:30",
    avatar: "JD"
  },
  {
    id: 2,
    author: "Sarah Smith",
    role: "Designer",
    message: "The new UI mockups are ready for review. I've incorporated the client feedback from last week's meeting. Please check the updated designs in Figma.",
    timestamp: "2024-10-24 11:15",
    avatar: "SS"
  },
  {
    id: 3,
    author: "Robert Wilson",
    role: "Client",
    message: "Great progress on the project! The demo looked fantastic. One small request - can we adjust the color scheme to match our brand guidelines better?",
    timestamp: "2024-10-23 16:45",
    avatar: "RW"
  },
  {
    id: 4,
    author: "Mike Johnson",
    role: "Project Manager",
    message: "Team meeting scheduled for tomorrow at 2 PM to discuss the payment integration requirements. Please come prepared with your questions.",
    timestamp: "2024-10-23 09:20",
    avatar: "MJ"
  },
  {
    id: 5,
    author: "Sarah Smith",
    role: "Designer",
    message: "I've updated the mobile responsive designs. The checkout flow now works seamlessly across all device sizes. Ready for development implementation.",
    timestamp: "2024-10-22 15:30",
    avatar: "SS"
  }
];

// Goal form interface
interface GoalFormData {
  name: string;
  description: string;
  assignedTo: string;
  assignedFrom: string;
  service: string;
  createDate: string;
  endDate: string;
  status: string;
  projectName: string;
  files: File[];
}

const SupportProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState("");
  const [discussions, setDiscussions] = useState(mockDiscussions);
  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [goalFormData, setGoalFormData] = useState<GoalFormData>({
    name: "",
    description: "",
    assignedTo: "",
    assignedFrom: "",
    service: "",
    createDate: new Date().toISOString().split('T')[0],
    endDate: "",
    status: "pending",
    projectName: "",
    files: []
  });

  const projectId = parseInt(id || '0');
  const project = mockProjectData[projectId as keyof typeof mockProjectData];

  if (!project) {
    return (
      <SupportLayout title="Project Not Found" subtitle="The requested project could not be found">
        <div className="text-center py-8">
          <p className="text-cream/60 mb-4">Project not found</p>
          <button
            onClick={() => navigate('/support/projects')}
            className="bg-green/20 text-cream border border-cream/40 px-4 py-2 rounded-lg hover:bg-green/30 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </SupportLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green/20 text-cream border border-green/40';
      case 'in_progress': return 'bg-pink/20 text-pink border border-pink/40';
      case 'completed': return 'bg-green/20 text-cream border border-cream/40';
      case 'planning': return 'bg-blue/20 text-blue border border-blue/40';
      default: return 'bg-black/20 text-cream border border-black/40';
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newDiscussion = {
        id: discussions.length + 1,
        author: "Support Manager",
        role: "Support",
        message: newMessage.trim(),
        timestamp: new Date().toLocaleString(),
        avatar: "SM"
      };
      setDiscussions([newDiscussion, ...discussions]);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleGoalFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setGoalFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddGoal = () => {
    setGoalFormData({
      ...goalFormData,
      projectName: project?.name || ""
    });
    setShowAddGoalModal(true);
  };

  const handleSaveGoal = () => {
    console.log('Saving goal:', goalFormData);
    // Here you would typically send the data to your backend
    setShowAddGoalModal(false);
    setGoalFormData({
      name: "",
      description: "",
      assignedTo: "",
      assignedFrom: "",
      service: "",
      createDate: new Date().toISOString().split('T')[0],
      endDate: "",
      status: "pending",
      projectName: "",
      files: []
    });
  };

  const handleCloseModal = () => {
    setShowAddGoalModal(false);
    setGoalFormData({
      name: "",
      description: "",
      assignedTo: "",
      assignedFrom: "",
      service: "",
      createDate: new Date().toISOString().split('T')[0],
      endDate: "",
      status: "pending",
      projectName: "",
      files: []
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setGoalFormData(prev => ({
        ...prev,
        files: [...prev.files, ...newFiles]
      }));
    }
  };

  const handleRemoveFile = (index: number) => {
    setGoalFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <SupportLayout
      title={project.name}
      subtitle={`Project Details - ${project.businessName}`}
    >
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate('/support/projects')}
          className="flex items-center gap-2 text-cream/60 hover:text-cream transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </button>

        {/* Project Overview */}
        <div className="bg-linear-to-br from-black/80 via-cream/40 to-black/80 border border-cream/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl backdrop-blur-md p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Project Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-cream">{project.name}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('_', ' ')}
                </span>
              </div>
              
              <p className="text-cream/80 leading-relaxed">{project.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-cream/70">
                  <Calendar size={16} />
                  <div>
                    <p className="text-xs">Start Date</p>
                    <p className="font-medium">{new Date(project.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-cream/70">
                  <Calendar size={16} />
                  <div>
                    <p className="text-xs">End Date</p>
                    <p className="font-medium">{new Date(project.endDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-cream/70 text-sm">Progress</span>
                  <span className="text-cream font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div 
                    className="bg-green h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-4">
              {/* Services */}
              <div className="flex items-start gap-2">
                <Briefcase size={16} className="text-cream mt-1" />
                <div>
                  <h4 className="text-cream font-medium mb-2">Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, index) => (
                      <span key={index} className="bg-green/20 text-cream px-2 py-1 rounded text-sm">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Goals */}
              <div className="flex items-start gap-2">
                <Target size={16} className="text-cream mt-1" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-cream font-medium">Goals</h4>
                    <button
                      onClick={handleAddGoal}
                      className="flex items-center gap-1 bg-green/20 hover:bg-green/30 text-cream border border-green/40 px-2 py-1 rounded text-xs transition-colors"
                    >
                      <Plus size={12} />
                      Add Goal
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.goals.map((goal, index) => (
                      <span key={index} className="bg-green/20 text-cream px-2 py-1 rounded text-sm">
                        {goal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div className="flex items-start gap-2">
                <Users size={16} className="text-cream mt-1" />
                <div>
                  <h4 className="text-cream font-medium mb-2">Team Members</h4>
                  <div className="space-y-1">
                    {project.teamMembers.map((member, index) => (
                      <p key={index} className="text-cream/70 text-sm">{member}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Client Contact */}
              <div className="bg-black/20 rounded-lg p-3">
                <h4 className="text-cream font-medium mb-2">Client Contact</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-cream/90">{project.clientContact}</p>
                  <p className="text-cream/70">{project.clientEmail}</p>
                  <p className="text-cream/70">{project.clientPhone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Discussion */}
        <div className="bg-linear-to-br from-black/80 via-cream/40 to-black/80 border border-cream/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl backdrop-blur-md overflow-hidden">
          <div className="p-6 border-b border-cream/30">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} className="text-cream" />
              <h3 className="text-lg font-medium text-cream">Project Discussion</h3>
              <span className="bg-green/20 text-cream px-2 py-1 rounded-full text-xs">
                {discussions.length} messages
              </span>
            </div>
          </div>

          {/* Discussion Messages */}
          <div className="max-h-96 overflow-y-auto">
            {discussions.length > 0 ? (
              <div className="divide-y divide-cream/20">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="p-4 hover:bg-green/5 transition-colors">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-green/20 rounded-full flex items-center justify-center text-cream text-sm font-medium shrink-0">
                        {discussion.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-cream">{discussion.author}</span>
                          <span className="text-cream/70 text-xs">{discussion.role}</span>
                          <span className="text-cream/50 text-xs">{discussion.timestamp}</span>
                        </div>
                        <p className="text-cream/80 leading-relaxed">{discussion.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-cream/60">
                No discussions yet. Start the conversation!
              </div>
            )}
          </div>

          {/* Message Input - Moved to end */}
          <div className="p-4 border-t border-cream/30">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-green/20 rounded-full flex items-center justify-center text-cream text-sm font-medium">
                SM
              </div>
              <div className="flex-1 flex gap-2">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-black/40 border border-cream/30 rounded-lg p-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none resize-none"
                  rows={2}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-green/20 hover:bg-green/30 disabled:opacity-50 disabled:cursor-not-allowed text-cream border border-cream/40 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send size={16} />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Add Goal Modal */}
        {showAddGoalModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-linear-to-br from-black/90 via-cream/20 to-black/90 border border-cream/30 rounded-2xl p-4 w-full max-w-4xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-cream">Add Goal</h3>
                <button
                  onClick={handleCloseModal}
                  className="text-cream/60 hover:text-cream transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form className="space-y-3">
                {/* Row 1: Name and Project Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Goal Name</label>
                    <input
                      type="text"
                      name="name"
                      value={goalFormData.name}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none"
                      placeholder="Enter goal name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Project Name</label>
                    <input
                      type="text"
                      name="projectName"
                      value={goalFormData.projectName}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none"
                      placeholder="Project name"
                      required
                    />
                  </div>
                </div>

                {/* Row 2: Description */}
                <div>
                  <label className="block text-cream/70 text-sm font-medium mb-1">Description</label>
                  <textarea
                    name="description"
                    value={goalFormData.description}
                    onChange={handleGoalFormChange}
                    rows={2}
                    className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none resize-none"
                    placeholder="Enter goal description"
                    required
                  />
                </div>

                {/* Row 3: Assigned To and Assigned From */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Assigned To</label>
                    <input
                      type="text"
                      name="assignedTo"
                      value={goalFormData.assignedTo}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none"
                      placeholder="Assign to team member"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Assigned From</label>
                    <input
                      type="text"
                      name="assignedFrom"
                      value={goalFormData.assignedFrom}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream placeholder-cream/50 focus:ring-2 focus:ring-cream focus:outline-none"
                      placeholder="Assigned by"
                      required
                    />
                  </div>
                </div>

                {/* Row 4: Service and Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Service</label>
                    <select
                      name="service"
                      value={goalFormData.service}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                      required
                    >
                      <option value="">Select Service</option>
                      <option value="Web Development">Web Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Mobile Development">Mobile Development</option>
                      <option value="API Integration">API Integration</option>
                      <option value="Cloud Solutions">Cloud Solutions</option>
                      <option value="DevOps">DevOps</option>
                      <option value="SEO Optimization">SEO Optimization</option>
                      <option value="System Integration">System Integration</option>
                      <option value="Data Migration">Data Migration</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Status</label>
                    <select
                      name="status"
                      value={goalFormData.status}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                      required
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="on_hold">On Hold</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Create Date and End Date */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">Create Date</label>
                    <input
                      type="date"
                      name="createDate"
                      value={goalFormData.createDate}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-cream/70 text-sm font-medium mb-1">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={goalFormData.endDate}
                      onChange={handleGoalFormChange}
                      className="w-full bg-black/40 border border-cream/30 rounded-lg px-3 py-2 text-cream focus:ring-2 focus:ring-cream focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Row 6: File Upload */}
                <div>
                  <label className="block text-cream/70 text-sm font-medium mb-1">Attach Files</label>
                  <div className="space-y-2">
                    {/* File Upload Area */}
                    <div className="border-2 border-dashed border-cream/30 rounded-lg p-3 text-center hover:border-cream/50 transition-colors">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif,.zip,.rar"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="w-6 h-6 text-cream/50 mx-auto mb-1" />
                        <p className="text-cream/70 text-sm">Click to upload files</p>
                        <p className="text-cream/50 text-xs">PDF, DOC, TXT, Images, ZIP supported</p>
                      </label>
                    </div>

                    {/* Uploaded Files List */}
                    {goalFormData.files.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-cream/70 text-sm font-medium">Uploaded Files:</p>
                        {goalFormData.files.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-black/40 rounded-lg p-3">
                            <div className="flex items-center gap-2">
                              <File className="w-4 h-4 text-cream/60" />
                              <div>
                                <p className="text-cream/90 text-sm font-medium">{file.name}</p>
                                <p className="text-cream/50 text-xs">{formatFileSize(file.size)}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFile(index)}
                              className="text-red-400 hover:text-red-300 transition-colors"
                              title="Remove file"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 bg-gray-600/20 hover:bg-gray-600/30 text-gray-300 border border-gray-600/40 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveGoal}
                    className="px-4 py-2 bg-green/20 hover:bg-green/30 text-cream border border-green/40 rounded-lg transition-colors"
                  >
                    Save Goal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </SupportLayout>
  );
};

export default SupportProjectDetail;
