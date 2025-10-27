import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, MessageCircle, Calendar, Users, Target, Briefcase } from "lucide-react";

// Mock project data - in real app this would come from API
const mockProjectData = {
  "tech-1": {
    id: "tech-1",
    name: "E-commerce Platform Redesign",
    businessName: "TechCorp Solutions",
    services: ["Web Development", "UI/UX Design"],
    goals: ["Frontend Overhaul", "React 18 Migration", "Modern UI Components"],
    status: "in_progress",
    description: "Complete frontend overhaul of the e-commerce platform with React 18 and modern UI components",
    startDate: "2024-10-01",
    endDate: "2024-12-15",
    progress: 65,
    teamMembers: ["John Smith", "Sarah Johnson", "Mike Chen"],
    clientContact: "TechCorp Solutions",
    clientEmail: "contact@techcorp.com",
    clientPhone: "+1 (555) 123-4567",
    techLead: "John Smith",
    priority: "high"
  },
  "tech-2": {
    id: "tech-2",
    name: "Mobile App Backend API",
    businessName: "Digital Dynamics LLC",
    services: ["Mobile App Development", "API Development"],
    goals: ["RESTful API", "Real-time Features", "iOS/Android Support"],
    status: "in_progress",
    description: "RESTful API development for iOS and Android mobile applications with real-time features",
    startDate: "2024-09-15",
    endDate: "2024-11-30",
    progress: 78,
    teamMembers: ["Mike Chen", "Emily Davis", "Alex Rodriguez"],
    clientContact: "Digital Dynamics LLC",
    clientEmail: "contact@digitaldynamics.com",
    clientPhone: "+1 (555) 234-5678",
    techLead: "Mike Chen",
    priority: "critical"
  },
  "tech-3": {
    id: "tech-3",
    name: "Cloud Infrastructure Migration",
    businessName: "CloudFirst Enterprises",
    services: ["Cloud Solutions", "DevOps"],
    goals: ["AWS Migration", "Docker Containerization", "Legacy System Upgrade"],
    status: "review",
    description: "Migration of legacy systems to AWS cloud infrastructure with Docker containerization",
    startDate: "2024-08-01",
    endDate: "2024-10-31",
    progress: 92,
    teamMembers: ["David Brown", "Lisa Anderson", "Sarah Johnson"],
    clientContact: "CloudFirst Enterprises",
    clientEmail: "contact@cloudfirst.com",
    clientPhone: "+1 (555) 345-6789",
    techLead: "David Brown",
    priority: "high"
  },
  "tech-4": {
    id: "tech-4",
    name: "AI-Powered Analytics Dashboard",
    businessName: "DataTech Innovations",
    services: ["Web Development", "AI/ML Solutions", "Data Analytics"],
    goals: ["Machine Learning", "Real-time Visualization", "Data Processing"],
    status: "planning",
    description: "Development of machine learning analytics dashboard with real-time data visualization",
    startDate: "2024-10-15",
    endDate: "2025-02-28",
    progress: 15,
    teamMembers: ["Sarah Johnson", "Mike Chen", "Alex Rodriguez"],
    clientContact: "DataTech Innovations",
    clientEmail: "contact@datatech.com",
    clientPhone: "+1 (555) 456-7890",
    techLead: "Sarah Johnson",
    priority: "medium"
  },
  "tech-5": {
    id: "tech-5",
    name: "Microservices Architecture",
    businessName: "ScaleTech Systems",
    services: ["Backend Development", "DevOps", "System Architecture"],
    goals: ["Scalability", "Performance", "Maintainability"],
    status: "in_progress",
    description: "Breaking down monolithic application into microservices with Kubernetes orchestration",
    startDate: "2024-09-01",
    endDate: "2024-12-31",
    progress: 45,
    teamMembers: ["Emily Davis", "John Smith", "David Brown"],
    clientContact: "ScaleTech Systems",
    clientEmail: "contact@scaletech.com",
    clientPhone: "+1 (555) 567-8901",
    techLead: "Emily Davis",
    priority: "high"
  },
  "tech-6": {
    id: "tech-6",
    name: "Blockchain Integration Platform",
    businessName: "CryptoFinance Corp",
    services: ["Blockchain Development", "Security Solutions"],
    goals: ["Secure Transactions", "Smart Contracts", "Decentralization"],
    status: "completed",
    description: "Integration of blockchain technology for secure transactions and smart contracts",
    startDate: "2024-06-01",
    endDate: "2024-09-30",
    progress: 100,
    teamMembers: ["David Brown", "Sarah Johnson", "Mike Chen"],
    clientContact: "CryptoFinance Corp",
    clientEmail: "contact@cryptofinance.com",
    clientPhone: "+1 (555) 678-9012",
    techLead: "David Brown",
    priority: "critical"
  },
  "tech-7": {
    id: "tech-7",
    name: "IoT Device Management System",
    businessName: "SmartHome Technologies",
    services: ["IoT Development", "Real-time Systems"],
    goals: ["Device Monitoring", "Real-time Control", "Data Analytics"],
    status: "in_progress",
    description: "Real-time monitoring and management system for IoT devices with MQTT protocol",
    startDate: "2024-10-10",
    endDate: "2025-01-15",
    progress: 30,
    teamMembers: ["Lisa Anderson", "Mike Chen", "Emily Davis"],
    clientContact: "SmartHome Technologies",
    clientEmail: "contact@smarthome.com",
    clientPhone: "+1 (555) 789-0123",
    techLead: "Lisa Anderson",
    priority: "medium"
  },
  "tech-8": {
    id: "tech-8",
    name: "Progressive Web App",
    businessName: "WebTech Solutions",
    services: ["Web Development", "Mobile Solutions"],
    goals: ["Offline Capabilities", "Push Notifications", "Performance"],
    status: "review",
    description: "Development of PWA with offline capabilities and push notifications",
    startDate: "2024-08-15",
    endDate: "2024-11-15",
    progress: 85,
    teamMembers: ["John Smith", "Emily Davis", "Sarah Johnson"],
    clientContact: "WebTech Solutions",
    clientEmail: "contact@webtech.com",
    clientPhone: "+1 (555) 890-1234",
    techLead: "John Smith",
    priority: "medium"
  }
};

// Mock discussion data
const mockDiscussions = [
  {
    id: 1,
    author: "John Smith",
    role: "Tech Lead",
    message: "I've completed the authentication module implementation. The JWT token system is working perfectly with refresh token rotation. Ready for code review.",
    timestamp: "2024-10-24 14:30",
    avatar: "JS"
  },
  {
    id: 2,
    author: "Sarah Johnson",
    role: "Backend Developer",
    message: "The API endpoints for user management are complete. I've added comprehensive error handling and input validation. Documentation is updated in Swagger.",
    timestamp: "2024-10-24 11:15",
    avatar: "SJ"
  },
  {
    id: 3,
    author: "Robert Wilson",
    role: "Client",
    message: "Great progress on the project! The demo looked fantastic. One request - can we add two-factor authentication for admin users?",
    timestamp: "2024-10-23 16:45",
    avatar: "RW"
  },
  {
    id: 4,
    author: "Mike Chen",
    role: "Full Stack Developer",
    message: "Database optimization is complete. Query performance improved by 60%. Also implemented Redis caching for frequently accessed data.",
    timestamp: "2024-10-23 09:20",
    avatar: "MC"
  },
  {
    id: 5,
    author: "Emily Davis",
    role: "UI/UX Designer",
    message: "Updated the mobile responsive designs based on user feedback. The checkout flow now works seamlessly across all device sizes. Figma files are updated.",
    timestamp: "2024-10-22 15:30",
    avatar: "ED"
  }
];

interface ProjectDetailProps {
  Layout: React.ComponentType<{
    title: string;
    subtitle: string;
    userName?: string;
    notificationCount?: number;
    onNotificationClick?: () => void;
    onProfileClick?: () => void;
    children: React.ReactNode;
  }>;
  basePath: string;
  userName?: string;
  userRole?: string;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ 
  Layout, 
  basePath, 
  userName = "User",
  userRole = "user"
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState("");
  const [discussions, setDiscussions] = useState(mockDiscussions);

  const project = mockProjectData[id as keyof typeof mockProjectData];

  if (!project) {
    return (
      <Layout title="Project Not Found" subtitle="The requested project could not be found">
        <div className="text-center py-8">
          <p className="text-cream/60 mb-4">Project not found</p>
          <button
            onClick={() => navigate(`${basePath}/dashboard`)}
            className="bg-parrot/20 text-cream border border-parrot/40 px-4 py-2 rounded-lg hover:bg-parrot/30 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-parrot/20 text-parrot border border-parrot/40';
      case 'in_progress': return 'bg-blue/20 text-blue-400 border border-blue/40';
      case 'completed': return 'bg-green/20 text-green-400 border border-green/40';
      case 'planning': return 'bg-yellow/20 text-yellow-400 border border-yellow/40';
      default: return 'bg-gray/20 text-cream border border-gray/40';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-cream/60';
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newDiscussion = {
        id: discussions.length + 1,
        author: userName,
        role: userRole === "admin" ? "Admin" : userRole === "tech" ? "Tech Manager" : "Manager",
        message: newMessage.trim(),
        timestamp: new Date().toLocaleString(),
        avatar: userName.split(' ').map(n => n[0]).join('').toUpperCase()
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

  return (
    <Layout
      title={project.name}
      subtitle={`Project Details - ${project.businessName}`}
    >
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(`${basePath}/projects`)}
          className="flex items-center gap-2 text-cream/60 hover:text-cream transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </button>

        {/* Project Overview */}
        <div className="bg-black/60 border-2 border-cream/20 rounded-2xl p-6 backdrop-blur-md">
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
                    className="bg-parrot h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Priority */}
              <div className="flex items-center gap-2">
                <span className="text-cream/70 text-sm">Priority:</span>
                <span className={`font-medium ${getPriorityColor(project.priority)}`}>
                  {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)}
                </span>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-4">
              {/* Services */}
              <div className="flex items-start gap-2">
                <Briefcase size={16} className="text-parrot mt-1" />
                <div>
                  <h4 className="text-cream font-medium mb-2">Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, index) => (
                      <span key={index} className="bg-parrot/20 text-parrot px-2 py-1 rounded text-sm">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Goals */}
              <div className="flex items-start gap-2">
                <Target size={16} className="text-blue-400 mt-1" />
                <div>
                  <h4 className="text-cream font-medium mb-2">Goals</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.goals.map((goal, index) => (
                      <span key={index} className="bg-blue/20 text-blue-400 px-2 py-1 rounded text-sm">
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
                    <div className="flex items-center gap-2">
                      <span className="text-parrot text-sm font-medium">Tech Lead:</span>
                      <span className="text-cream/90 text-sm">{project.techLead}</span>
                    </div>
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
        <div className="bg-black/60 border-2 border-cream/20 rounded-2xl backdrop-blur-md overflow-hidden">
          <div className="p-6 border-b border-cream/20">
            <div className="flex items-center gap-2">
              <MessageCircle size={20} className="text-parrot" />
              <h3 className="text-lg font-medium text-cream">Project Discussion</h3>
              <span className="bg-parrot/20 text-parrot px-2 py-1 rounded-full text-xs">
                {discussions.length} messages
              </span>
            </div>
          </div>

          {/* Discussion Messages */}
          <div className="max-h-96 overflow-y-auto">
            {discussions.length > 0 ? (
              <div className="divide-y divide-cream/10">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="p-4 hover:bg-cream/5 transition-colors">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-parrot/20 rounded-full flex items-center justify-center text-parrot text-sm font-medium shrink-0">
                        {discussion.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-cream">{discussion.author}</span>
                          <span className="text-parrot/70 text-xs">{discussion.role}</span>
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

          {/* Message Input */}
          <div className="p-4 border-t border-cream/20">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-parrot/20 rounded-full flex items-center justify-center text-parrot text-sm font-medium">
                {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
              <div className="flex-1 flex gap-2">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-black/40 border border-cream/20 rounded-lg p-3 text-cream placeholder-cream/50 focus:ring-2 focus:ring-parrot focus:outline-none resize-none"
                  rows={2}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-parrot/20 hover:bg-parrot/30 disabled:opacity-50 disabled:cursor-not-allowed text-cream border border-parrot/40 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send size={16} />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetail;
