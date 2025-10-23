import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TechEmployeeLayout from '../TechEmployeeLayout';

interface Project {
  id: string;
  title: string;
  status: 'planning' | 'in_progress' | 'review' | 'completed';
  team: string;
  teamSize: number;
  deadline: string;
  isOverdue: boolean;
  createdDate: string;
}

const TechEmployeeProjects: React.FC = () => {
  const navigate = useNavigate();
  
  // Mock project data matching the image
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'planning',
      status: 'planning',
      team: 'test',
      teamSize: 5,
      deadline: '2d overdue 10/15/2025',
      isOverdue: true,
      createdDate: 'Created'
    },
    {
      id: '2',
      title: 'planning',
      status: 'planning',
      team: 'test',
      teamSize: 2,
      deadline: '2d overdue 10/15/2025',
      isOverdue: true,
      createdDate: 'Created'
    },
    {
      id: '3',
      title: 'planning',
      status: 'planning',
      team: 'test',
      teamSize: 5,
      deadline: '2d overdue 10/15/2025',
      isOverdue: true,
      createdDate: 'Created'
    },
    {
      id: '4',
      title: 'planning',
      status: 'planning',
      team: 'test',
      teamSize: 5,
      deadline: '2d overdue 10/15/2025',
      isOverdue: true,
      createdDate: 'Created'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'text-blue-400';
      case 'in_progress':
        return 'text-yellow-400';
      case 'review':
        return 'text-purple-400';
      case 'completed':
        return 'text-pink';
      default:
        return 'text-cream/60';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-blue-500/20 border-blue-500/30';
      case 'in_progress':
        return 'bg-yellow-500/20 border-yellow-500/30';
      case 'review':
        return 'bg-purple-500/20 border-purple-500/30';
      case 'completed':
        return 'bg-pink/20 border-pink/30';
      default:
        return 'bg-black/40 border-pink/30';
    }
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/tech-employee/projects/${projectId}`);
  };

  return (
    <TechEmployeeLayout title="My Projects" subtitle="Your assigned projects">
      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-pink/20 border border-pink/40 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer text-center">
            <h2 className="text-pink text-2xl font-bold mb-2">2</h2>
            <p className="text-sm text-cream/80 font-medium">Total Projects</p>
          </div>
          <div className="bg-yellow-500/20 border border-yellow-500/40 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer text-center">
            <h2 className="text-yellow-300 text-2xl font-bold mb-2">0</h2>
            <p className="text-sm text-cream/80 font-medium">In Progress</p>
          </div>
          <div className="bg-blue-500/20 border border-blue-500/40 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer text-center">
            <h2 className="text-blue-300 text-2xl font-bold mb-2">2</h2>
            <p className="text-sm text-cream/80 font-medium">Total Goals</p>
          </div>
          <div className="bg-purple-500/20 border border-purple-500/40 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer text-center">
            <h2 className="text-purple-300 text-2xl font-bold mb-2">0</h2>
            <p className="text-sm text-cream/80 font-medium">Done</p>
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <h2 className="text-cream text-2xl font-bold mb-6">Your Projects</h2>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project.id)}
                className={`rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg border p-6 backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer ${getStatusBg(project.status)}`}
              >
                {/* Status Badge */}
                <div className="mb-4">
                  <span className={`text-sm font-semibold ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-cream text-lg font-semibold mb-2">{project.title}</h3>

                {/* Team Info */}
                <div className="mb-3">
                  <p className="text-cream/80 text-sm mb-1">{project.team}</p>
                  <p className="text-cream/60 text-sm">Team: {project.teamSize}</p>
                </div>

                {/* Deadline */}
                <div className="mb-3">
                  <p className="text-cream/80 text-sm">Deadline</p>
                  <p className={`text-sm font-medium ${project.isOverdue ? 'text-red-400' : 'text-cream/80'}`}>
                    {project.deadline}
                  </p>
                </div>

                {/* Created Date */}
                <div>
                  <p className="text-cream/60 text-sm">{project.createdDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeProjects;
