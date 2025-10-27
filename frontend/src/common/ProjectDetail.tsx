import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, MessageCircle, Calendar, Users, Target, Briefcase } from "lucide-react";
import { projectApi } from '../services/admin/projectApi';
import { goalApi } from '../services/admin/goalApi';
import { messageApi, type MessageDisplay } from '../services/admin/messageApi';
import type { ProjectDisplay } from '../types/project';
import type { GoalDisplay } from '../types/goal';
import type { TaskDisplay } from '../types/task';
import LoadingSpinner from './LoadingSpinner';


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
  userName = "User"
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState("");
  const [discussions, setDiscussions] = useState<MessageDisplay[]>([]);
  const [project, setProject] = useState<ProjectDisplay | null>(null);
  const [goals, setGoals] = useState<GoalDisplay[]>([]);
  const [tasks, setTasks] = useState<TaskDisplay[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sendingMessage, setSendingMessage] = useState(false);

  // Load project data
  useEffect(() => {
    const loadProjectData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Load project details, goals, and messages in parallel
        // Note: tasks are included in project response
        const [projectRes, goalsRes, messagesRes] = await Promise.all([
          projectApi.getProjectById(id),
          goalApi.getGoals({ project_id: id, limit: 100 }),
          messageApi.getProjectMessages(id, { limit: 50 }).catch(() => ({ success: false, data: { messages: [] } }))
        ]);
        
        if (projectRes.success && projectRes.data?.project) {
          const projectData = projectRes.data.project;
          
          // Debug: Log the actual structure we receive
          console.log('🔍 Project data received:', projectData);
          console.log('🔍 Customer data:', (projectData as any).customer_id);
          console.log('🔍 Manager data:', (projectData as any).manager_id);
          console.log('🔍 Support data:', (projectData as any).support_id);
          console.log('🔍 Tasks data:', projectRes.data.tasks);
          
          // Handle populated fields - backend populates customer_id, manager_id, support_id
          const processedProject = {
            ...projectData,
            customer_name: (projectData as any).customer_id?.name || (projectData as any).customer_id?.company_name,
            customer_email: (projectData as any).customer_id?.email,
            customer_phone: (projectData as any).customer_id?.phone_number,
            customer_company: (projectData as any).customer_id?.company_name,
            manager_name: (projectData as any).manager_id?.name,
            manager_email: (projectData as any).manager_id?.email,
            support_name: (projectData as any).support_id?.name,
            support_email: (projectData as any).support_id?.email
          };
          
          console.log('🔍 Processed project:', processedProject);
          
          setProject(processedProject);
          setProgress(projectRes.data.progress || 0);
          
          // Also set tasks from the project response
          if (projectRes.data.tasks) {
            setTasks(projectRes.data.tasks);
          }
        } else {
          throw new Error(projectRes.message || 'Failed to load project');
        }
        
        if (goalsRes.success && goalsRes.data?.goals) {
          setGoals(goalsRes.data.goals);
        }
        
        // Tasks are handled in project response above
        
        if (messagesRes.success && messagesRes.data?.messages) {
          setDiscussions(messagesRes.data.messages);
        }
        
      } catch (error: any) {
        console.error('Error loading project data:', error);
        setError(error.message || 'Failed to load project data');
      } finally {
        setLoading(false);
      }
    };
    
    loadProjectData();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <Layout title="Loading Project" subtitle="Please wait...">
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  // Error state
  if (error) {
    return (
      <Layout title="Error" subtitle="Failed to load project">
        <div className="text-center py-8">
          <p className="text-red-400 mb-4">⚠️ {error}</p>
          <button
            onClick={() => navigate(`${basePath}/projects`)}
            className="bg-parrot/20 text-cream border border-parrot/40 px-4 py-2 rounded-lg hover:bg-parrot/30 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </Layout>
    );
  }

  // Project not found
  if (!project) {
    return (
      <Layout title="Project Not Found" subtitle="The requested project could not be found">
        <div className="text-center py-8">
          <p className="text-cream/60 mb-4">Project not found</p>
          <button
            onClick={() => navigate(`${basePath}/projects`)}
            className="bg-parrot/20 text-cream border border-parrot/40 px-4 py-2 rounded-lg hover:bg-parrot/30 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-yellow/20 text-yellow-400 border border-yellow/40';
      case 'todo': return 'bg-blue/20 text-blue-400 border border-blue/40';
      case 'in_progress': return 'bg-parrot/20 text-parrot border border-parrot/40';
      case 'review': return 'bg-purple/20 text-purple-400 border border-purple/40';
      case 'completed': return 'bg-green/20 text-green-400 border border-green/40';
      case 'cancelled': return 'bg-red/20 text-red-400 border border-red/40';
      default: return 'bg-gray/20 text-cream border border-gray/40';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-cream/60';
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !project?._id) return;
    
    try {
      setSendingMessage(true);
      
      const response = await messageApi.createMessage({
        content: newMessage.trim(),
        project_id: project._id
      });
      
      if (response.success && response.data?.message) {
        setDiscussions([response.data.message, ...discussions]);
        setNewMessage("");
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
    } finally {
      setSendingMessage(false);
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
      subtitle={`Project Details - ${(project as any).customer_name || 'Customer'}`}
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
                    <p className="text-xs">Created Date</p>
                    <p className="font-medium">{new Date(project.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-cream/70">
                  <Calendar size={16} />
                  <div>
                    <p className="text-xs">End Date</p>
                    <p className="font-medium">{project.end_date ? new Date(project.end_date).toLocaleDateString() : 'Not set'}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-cream/70 text-sm">Progress</span>
                  <span className="text-cream font-medium">{progress}%</span>
                </div>
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div 
                    className="bg-parrot h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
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
                    {project.services && project.services.length > 0 ? (
                      project.services.map((service, index) => (
                        <span key={index} className="bg-parrot/20 text-parrot px-2 py-1 rounded text-sm">
                          {service}
                        </span>
                      ))
                    ) : (
                      <span className="text-cream/60 text-sm">No services specified</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Goals */}
              <div className="flex items-start gap-2">
                <Target size={16} className="text-blue-400 mt-1" />
                <div>
                  <h4 className="text-cream font-medium mb-2">Goals</h4>
                  <div className="flex flex-wrap gap-2">
                    {goals && goals.length > 0 ? (
                      goals.map((goal) => (
                        <span key={goal._id} className="bg-blue/20 text-blue-400 px-2 py-1 rounded text-sm">
                          {goal.title}
                        </span>
                      ))
                    ) : (
                      <span className="text-cream/60 text-sm">No goals defined</span>
                    )}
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
                      <span className="text-parrot text-sm font-medium">Manager:</span>
                      <span className="text-cream/90 text-sm">{(project as any).manager_name || 'Not assigned'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400 text-sm font-medium">Support:</span>
                      <span className="text-cream/90 text-sm">{(project as any).support_name || 'Not assigned'}</span>
                    </div>
                    {tasks && tasks.length > 0 && (
                      <div>
                        <span className="text-cream/70 text-sm font-medium">Tech Team:</span>
                        {Array.from(new Set(tasks.map(task => (task as any).tech_employee_id?.name).filter(Boolean))).map((techName, index) => (
                          <p key={index} className="text-cream/70 text-sm ml-2">{techName}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Client Contact */}
              <div className="bg-black/20 rounded-lg p-3">
                <h4 className="text-cream font-medium mb-2">Client Information</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-cream/90 font-medium">{(project as any).customer_name || 'Customer name not available'}</p>
                  {(project as any).customer_company && (
                    <p className="text-cream/80">{(project as any).customer_company}</p>
                  )}
                  {(project as any).customer_email && (
                    <p className="text-cream/70">{(project as any).customer_email}</p>
                  )}
                  {(project as any).customer_phone && (
                    <p className="text-cream/70">{(project as any).customer_phone}</p>
                  )}
                  <div className="border-t border-cream/10 pt-2 mt-2">
                    {project.total_amount && (
                      <p className="text-cream/70">Project Value: ${project.total_amount.toLocaleString()}</p>
                    )}
                    {project.sale_price && (
                      <p className="text-cream/70">Sale Price: ${project.sale_price.toLocaleString()}</p>
                    )}
                    {project.monthly_recurring_amount && (
                      <p className="text-cream/70">Monthly Recurring: ${project.monthly_recurring_amount.toLocaleString()}</p>
                    )}
                  </div>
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
                  <div key={discussion._id} className="p-4 hover:bg-cream/5 transition-colors">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-parrot/20 rounded-full flex items-center justify-center text-parrot text-sm font-medium shrink-0">
                        {discussion.sender_avatar || discussion.sender_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-cream">{discussion.sender_name || 'Unknown User'}</span>
                          <span className="text-parrot/70 text-xs">{discussion.sender_role || 'User'}</span>
                          <span className="text-cream/50 text-xs">{new Date(discussion.created_at).toLocaleString()}</span>
                        </div>
                        <p className="text-cream/80 leading-relaxed">{discussion.content}</p>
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
                  disabled={!newMessage.trim() || sendingMessage}
                  className="bg-parrot/20 hover:bg-parrot/30 disabled:opacity-50 disabled:cursor-not-allowed text-cream border border-parrot/40 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Send size={16} />
                  {sendingMessage ? 'Sending...' : 'Send'}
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
