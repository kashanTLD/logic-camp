import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, Send } from 'lucide-react';
import TechEmployeeLayout from '../TechEmployeeLayout';

interface Goal {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  expected_revenue: number;
  project_amount: number;
  deadline: string;
  support_employee_name?: string;
  tech_employee_name?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

const TechEmployeeProjectDetail: React.FC = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  // Mock project data
  const projectData = {
    id: projectId || '1',
    name: 'project 1',
    startDate: '2024-01-15',
    services: ['Web Development', 'UI/UX Design'],
    agent: 'John Smith',
    endDate: '2024-06-15',
    tasks: 15,
    support: 'Sarah Johnson',
    activationDate: '2024-01-20',
    closser: 'Mike Chen'
  };

  // Mock goals data using proper goal model
  const goals: Goal[] = [
    {
      id: '1',
      title: 'Frontend Development',
      description: 'Develop responsive user interface using React and TypeScript with modern design patterns',
      status: 'in_progress',
      priority: 'high',
      expected_revenue: 15000,
      project_amount: 12000,
      deadline: '2024-03-15',
      support_employee_name: 'Sarah Johnson',
      tech_employee_name: 'John Smith',
      completed: false,
      created_at: '2024-01-15',
      updated_at: '2024-02-10'
    },
    {
      id: '2',
      title: 'Backend API Development',
      description: 'Build RESTful API endpoints with Node.js, Express, and MongoDB integration',
      status: 'todo',
      priority: 'high',
      expected_revenue: 20000,
      project_amount: 18000,
      deadline: '2024-04-01',
      support_employee_name: 'Mike Chen',
      tech_employee_name: 'Emily Davis',
      completed: false,
      created_at: '2024-01-15',
      updated_at: '2024-02-05'
    },
    {
      id: '3',
      title: 'Database Schema Design',
      description: 'Design and implement scalable database schema with proper indexing and relationships',
      status: 'completed',
      priority: 'medium',
      expected_revenue: 8000,
      project_amount: 7500,
      deadline: '2024-02-28',
      support_employee_name: 'Lisa Anderson',
      tech_employee_name: 'David Brown',
      completed: true,
      created_at: '2024-01-10',
      updated_at: '2024-02-28'
    },
    {
      id: '4',
      title: 'Testing & Quality Assurance',
      description: 'Comprehensive testing including unit tests, integration tests, and end-to-end testing',
      status: 'review',
      priority: 'medium',
      expected_revenue: 10000,
      project_amount: 9000,
      deadline: '2024-05-15',
      support_employee_name: 'Jennifer White',
      tech_employee_name: 'Alex Rodriguez',
      completed: false,
      created_at: '2024-01-20',
      updated_at: '2024-02-12'
    },
    {
      id: '5',
      title: 'Deployment & DevOps',
      description: 'Set up CI/CD pipeline, server configuration, and production deployment processes',
      status: 'todo',
      priority: 'low',
      expected_revenue: 12000,
      project_amount: 10000,
      deadline: '2024-06-01',
      support_employee_name: 'Maria Garcia',
      tech_employee_name: 'Robert Johnson',
      completed: false,
      created_at: '2024-01-25',
      updated_at: '2024-02-01'
    }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleGoBack = () => {
    navigate('/tech-employee/projects');
  };

  const handleViewGoal = (goalId: string) => {
    navigate(`/tech-employee/projects/${projectId}/goals/${goalId}`);
  };

  return (
    <TechEmployeeLayout title="Project Screen" subtitle={projectData.name}>
      <div className="p-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 text-cream hover:text-pink transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-blue-400 text-lg font-semibold">projects</span>
          </button>
        </div>

        {/* Project Details Section */}
        <div className="mb-8">
          <h2 className="text-cream text-2xl font-bold text-center mb-6">Project Screen</h2>
          <h3 className="text-blue-400 text-xl font-semibold text-center mb-6">{projectData.name}</h3>
          
          {/* Project Info Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">start date</p>
              <p className="text-cream font-semibold">{projectData.startDate}</p>
            </div>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">Services</p>
              <p className="text-cream font-semibold">{projectData.services.join(', ')}</p>
            </div>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">agent</p>
              <p className="text-cream font-semibold">{projectData.agent}</p>
            </div>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">end date</p>
              <p className="text-cream font-semibold">{projectData.endDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">tasks 15</p>
              <p className="text-cream font-semibold">{projectData.tasks}</p>
            </div>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">Support</p>
              <p className="text-cream font-semibold">{projectData.support}</p>
            </div>
            <div className="bg-black/40 border border-blue-500/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">activation date</p>
              <p className="text-cream font-semibold">{projectData.activationDate}</p>
            </div>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-3 text-center">
              <p className="text-cream/60 text-sm mb-1">Closser</p>
              <p className="text-cream font-semibold">{projectData.closser}</p>
            </div>
          </div>
        </div>

        {/* All Goals Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-cream text-xl font-semibold">All Goals</h3>
            <button className="bg-black/40 border border-pink/30 rounded-lg px-4 py-2 text-cream hover:bg-pink/20 transition-all flex items-center gap-2">
              <Filter size={16} />
              Filter
            </button>
          </div>

          {/* Goals Table */}
          <div className="bg-black/40 border border-pink/30 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg overflow-hidden">
            {/* Table Header */}
            <div className="bg-black/60 border-b border-pink/30 p-4">
              <div className="grid grid-cols-6 gap-4 text-cream/80 text-sm font-semibold">
                <span>title</span>
                <span>status</span>
                <span>priority</span>
                <span>deadline</span>
                <span>tech employee</span>
                <span></span>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-pink/20">
              {goals.map((goal) => (
                <div key={goal.id} className="p-4 hover:bg-pink/10 transition-colors">
                  <div className="grid grid-cols-6 gap-4 items-center">
                    <span className="text-cream text-sm">{goal.title}</span>
                    <span className={`text-sm font-medium ${
                      goal.status === 'completed' ? 'text-green' :
                      goal.status === 'in_progress' ? 'text-yellow-400' :
                      goal.status === 'review' ? 'text-purple-400' :
                      goal.status === 'todo' ? 'text-blue-400' :
                      'text-red-400'
                    }`}>
                      {goal.status.replace('_', ' ')}
                    </span>
                    <span className={`text-sm font-medium ${
                      goal.priority === 'high' ? 'text-red-400' :
                      goal.priority === 'medium' ? 'text-yellow-400' :
                      goal.priority === 'low' ? 'text-green' :
                      'text-orange-400'
                    }`}>
                      {goal.priority}
                    </span>
                    <span className="text-cream text-sm">{goal.deadline}</span>
                    <span className="text-cream text-sm">{goal.tech_employee_name || 'Unassigned'}</span>
                    <button 
                      onClick={() => handleViewGoal(goal.id)}
                      className="bg-pink/20 border border-pink/30 rounded px-3 py-1 text-cream text-sm hover:bg-pink/30 transition-all"
                    >
                      view
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Discussion Section */}
        <div className="bg-black/40 border border-pink/30 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6">
          <h3 className="text-cream text-lg font-semibold mb-4">project discussion</h3>
          
          {/* Chat Messages */}
          <div className="space-y-4 mb-6 min-h-[200px]">
            {/* Sample messages */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-pink/20 rounded-full flex items-center justify-center">
                <span className="text-pink text-sm font-semibold">J</span>
              </div>
              <div className="bg-black/60 border border-pink/20 rounded-lg p-3 max-w-md">
                <p className="text-cream text-sm">Project kickoff meeting scheduled for tomorrow at 10 AM.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 justify-end">
              <div className="bg-pink/20 border border-pink/30 rounded-lg p-3 max-w-md">
                <p className="text-cream text-sm">Perfect! I'll prepare the technical requirements document.</p>
              </div>
              <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                <span className="text-blue-300 text-sm font-semibold">T</span>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="flex gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="write message"
              className="flex-1 bg-black/60 border border-pink/30 rounded-lg px-4 py-2 text-cream placeholder-cream/50 focus:outline-none focus:border-pink/50"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              className="bg-pink/20 border border-pink/30 rounded-lg px-4 py-2 text-cream hover:bg-pink/30 transition-all flex items-center gap-2"
            >
              <Send size={16} />
              send
            </button>
          </div>
        </div>
      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeProjectDetail;
