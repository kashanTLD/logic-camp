import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Filter, Upload } from 'lucide-react';
import TechEmployeeLayout from '../TechEmployeeLayout';

interface Task {
  id: string;
  name: string;
  email: string;
  role: string;
  designation: string;
  phone_number: string;
}

const TechEmployeeGoalDetail: React.FC = () => {
  const { projectId, goalId } = useParams();
  const navigate = useNavigate();

  // Mock goal data
  const goalData = {
    id: goalId || '1',
    name: 'goal 1',
    description: 'This is a comprehensive goal description that outlines the objectives, requirements, and expected outcomes for this particular goal. It includes technical specifications, timeline expectations, and deliverables that need to be completed.',
    supportEmployee: 'Support Employee',
    techManager: 'Tech manager'
  };

  // Mock tasks data
  const tasks: Task[] = [
    {
      id: '1',
      name: 'Setup Development Environment',
      email: 'dev.setup@project.com',
      role: 'Developer',
      designation: 'Frontend Developer',
      phone_number: '+1234567890'
    },
    {
      id: '2',
      name: 'Database Schema Design',
      email: 'db.design@project.com',
      role: 'Developer',
      designation: 'Database Architect',
      phone_number: '+1234567891'
    },
    {
      id: '3',
      name: 'API Integration',
      email: 'api.integration@project.com',
      role: 'Developer',
      designation: 'Backend Developer',
      phone_number: '+1234567892'
    },
    {
      id: '4',
      name: 'UI Component Development',
      email: 'ui.components@project.com',
      role: 'Developer',
      designation: 'UI Developer',
      phone_number: '+1234567893'
    },
    {
      id: '5',
      name: 'Testing & Quality Assurance',
      email: 'testing.qa@project.com',
      role: 'QA Engineer',
      designation: 'QA Lead',
      phone_number: '+1234567894'
    }
  ];

  // Mock files data
  const files = [
    'project-requirements.pdf',
    'technical-specifications.docx',
    'design-mockups.figma',
    'database-schema.sql',
    'api-documentation.md'
  ];

  const handleGoBack = () => {
    navigate(`/tech-employee/projects/${projectId}`);
  };

  const handleViewTask = (taskId: string) => {
    navigate(`/tech-employee/projects/${projectId}/goals/${goalId}/tasks/${taskId}`);
  };

  return (
    <TechEmployeeLayout title="Goal Screen" subtitle={goalData.name}>
      <div className="p-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 text-cream hover:text-pink transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-blue-400 text-lg font-semibold">project</span>
          </button>
        </div>

        {/* Goal Header */}
        <div className="text-center mb-8">
          <h2 className="text-cream text-2xl font-bold mb-2">goal Screen</h2>
          <h3 className="text-blue-400 text-xl font-semibold">{goalData.name}</h3>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          {/* Left Column - Description */}
          <div className="lg:col-span-2">
            <h4 className="text-cream text-lg font-semibold mb-4">Description</h4>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-4 h-[400px] overflow-y-auto">
              <div className="text-cream text-sm leading-relaxed">
                {goalData.description}
              </div>
            </div>
          </div>

          {/* Right Column - Files */}
          <div className="lg:col-span-3">
            <h4 className="text-cream text-lg font-semibold mb-4">files</h4>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-4 h-[400px]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-cream/60 text-sm">Project Files</span>
                <button className="bg-pink/20 border border-pink/30 rounded px-3 py-1 text-cream hover:bg-pink/30 transition-all flex items-center gap-2">
                  <Upload size={14} />
                  upload
                </button>
              </div>
              
              {/* File List */}
              <div className="space-y-3">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="bg-black/60 border border-pink/20 rounded-lg px-3 py-2 text-cream text-sm hover:bg-pink/10 transition-colors cursor-pointer"
                  >
                    {file}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All Tasks Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-cream text-xl font-semibold">All tasks</h3>
            <button className="bg-black/40 border border-pink/30 rounded-lg px-4 py-2 text-cream hover:bg-pink/20 transition-all flex items-center gap-2">
              <Filter size={16} />
              Filter
            </button>
          </div>

          {/* Tasks Table */}
          <div className="bg-black/40 border border-pink/30 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg overflow-hidden">
            {/* Table Header */}
            <div className="bg-black/60 border-b border-pink/30 p-4">
              <div className="grid grid-cols-6 gap-4 text-cream/80 text-sm font-semibold">
                <span>name</span>
                <span>email</span>
                <span>role</span>
                <span>designation</span>
                <span>phone number</span>
                <span></span>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-pink/20">
              {tasks.map((task) => (
                <div key={task.id} className="p-4 hover:bg-pink/10 transition-colors">
                  <div className="grid grid-cols-6 gap-4 items-center">
                    <span className="text-cream text-sm">{task.name}</span>
                    <span className="text-cream text-sm">{task.email}</span>
                    <span className="text-cream text-sm">{task.role}</span>
                    <span className="text-cream text-sm">{task.designation}</span>
                    <span className="text-cream text-sm">{task.phone_number}</span>
                    <button 
                      onClick={() => handleViewTask(task.id)}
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
      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeGoalDetail;
