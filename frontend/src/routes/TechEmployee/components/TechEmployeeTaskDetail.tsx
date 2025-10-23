import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import TechEmployeeLayout from '../TechEmployeeLayout';

interface TaskComment {
  id: string;
  user_name: string;
  comment: string;
  created_at: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  est_time: number; // in hours
  act_time: number; // in hours
  tech_employee_id?: string;
  tech_employee_name?: string;
  goal_id?: string;
  project_id: string;
  comments: TaskComment[];
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

const TechEmployeeTaskDetail: React.FC = () => {
  const { projectId, goalId, taskId } = useParams();
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'duration' | 'status'>('duration');

  // Mock task data using proper task model
  const taskData: Task = {
    id: taskId || '1',
    title: 'task 1',
    description: 'Implement user authentication system with JWT tokens, including login, registration, password reset functionality, and role-based access control. This task involves setting up secure authentication middleware, creating user models, implementing password hashing, and ensuring proper session management across the application.',
    status: 'in_progress',
    priority: 'high',
    est_time: 40, // 40 hours estimated
    act_time: 25, // 25 hours actual so far
    tech_employee_id: 'tech_001',
    tech_employee_name: 'John Smith',
    goal_id: goalId,
    project_id: projectId || '1',
    comments: [
      {
        id: '1',
        user_name: 'Sarah Johnson',
        comment: 'Started working on the authentication middleware. JWT implementation is in progress.',
        created_at: '2024-02-10T10:30:00Z'
      },
      {
        id: '2',
        user_name: 'John Smith',
        comment: 'Completed the user registration endpoint. Working on password reset functionality next.',
        created_at: '2024-02-12T14:15:00Z'
      },
      {
        id: '3',
        user_name: 'Mike Chen',
        comment: 'Please ensure proper input validation for all authentication endpoints.',
        created_at: '2024-02-13T09:45:00Z'
      },
      {
        id: '4',
        user_name: 'Emily Davis',
        comment: 'Added unit tests for the authentication service. All tests are passing.',
        created_at: '2024-02-14T16:20:00Z'
      }
    ],
    created_at: '2024-02-08T08:00:00Z',
    updated_at: '2024-02-14T16:20:00Z'
  };

  const handleGoBack = () => {
    if (goalId) {
      navigate(`/tech-employee/projects/${projectId}/goals/${goalId}`);
    } else {
      navigate(`/tech-employee/projects/${projectId}`);
    }
  };

  const handleSendComment = () => {
    if (newComment.trim()) {
      console.log('Adding comment:', newComment);
      // Here you would add the comment to the task
      setNewComment('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green';
      case 'in_progress':
        return 'text-yellow-400';
      case 'review':
        return 'text-purple-400';
      case 'todo':
        return 'text-blue-400';
      case 'cancelled':
        return 'text-red-400';
      default:
        return 'text-cream/60';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <TechEmployeeLayout title="Task Screen" subtitle={taskData.title}>
      <div className="p-6">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 text-cream hover:text-pink transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-blue-400 text-lg font-semibold">goal 1</span>
          </button>
        </div>

        {/* Task Header */}
        <div className="text-center mb-8">
          <h2 className="text-cream text-2xl font-bold mb-2">task Screen</h2>
          <h3 className="text-blue-400 text-xl font-semibold">{taskData.title}</h3>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Description Section */}
          <div>
            <h4 className="text-cream text-lg font-semibold mb-4">Description</h4>
            <div className="bg-black/40 border border-pink/30 rounded-lg p-4 min-h-[200px]">
              <div className="text-cream text-sm leading-relaxed">
                {taskData.description}
              </div>
            </div>
          </div>

          {/* Duration and Status Tabs */}
          <div>
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveTab('duration')}
                className={`px-6 py-3 rounded-lg border font-medium transition-all ${
                  activeTab === 'duration'
                    ? 'bg-pink/20 border-pink/30 text-pink'
                    : 'bg-black/40 border-pink/30 text-cream hover:bg-pink/10'
                }`}
              >
                duration
              </button>
              <button
                onClick={() => setActiveTab('status')}
                className={`px-6 py-3 rounded-lg border font-medium transition-all ${
                  activeTab === 'status'
                    ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                    : 'bg-black/40 border-pink/30 text-cream hover:bg-pink/10'
                }`}
              >
                status
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-black/40 border border-pink/30 rounded-lg p-6">
              {activeTab === 'duration' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-cream/80 text-sm mb-2">Estimated Time</h5>
                      <p className="text-cream text-lg font-semibold">{taskData.est_time} hours</p>
                    </div>
                    <div>
                      <h5 className="text-cream/80 text-sm mb-2">Actual Time</h5>
                      <p className="text-cream text-lg font-semibold">{taskData.act_time} hours</p>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-cream/80 text-sm mb-2">Progress</h5>
                    <div className="w-full bg-black/60 rounded-full h-3">
                      <div 
                        className="bg-pink h-3 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((taskData.act_time / taskData.est_time) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-cream/60 text-sm mt-2">
                      {Math.round((taskData.act_time / taskData.est_time) * 100)}% completed
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-cream/80 text-sm mb-2">Current Status</h5>
                      <p className={`text-lg font-semibold ${getStatusColor(taskData.status)}`}>
                        {taskData.status.replace('_', ' ')}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-cream/80 text-sm mb-2">Priority</h5>
                      <p className={`text-lg font-semibold ${
                        taskData.priority === 'high' ? 'text-red-400' :
                        taskData.priority === 'medium' ? 'text-yellow-400' :
                        taskData.priority === 'low' ? 'text-green' :
                        'text-orange-400'
                      }`}>
                        {taskData.priority}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-cream/80 text-sm mb-2">Assigned To</h5>
                    <p className="text-cream text-lg font-semibold">
                      {taskData.tech_employee_name || 'Unassigned'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Comments Section */}
          <div className="bg-black/40 border border-pink/30 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6">
            <h3 className="text-cream text-lg font-semibold mb-6">Comments</h3>
            
            {/* Comments List */}
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto chat-scrollbar">
              {taskData.comments.map((comment) => (
                <div key={comment.id} className="bg-black/60 border border-pink/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-pink font-semibold text-sm">{comment.user_name}</span>
                    <span className="text-cream/60 text-xs">{formatDate(comment.created_at)}</span>
                  </div>
                  <p className="text-cream text-sm leading-relaxed">{comment.comment}</p>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="flex gap-3">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="add new comment"
                className="flex-1 bg-black/60 border border-pink/30 rounded-lg px-4 py-3 text-cream placeholder-cream/50 focus:outline-none focus:border-pink/50"
                onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
              />
              <button
                onClick={handleSendComment}
                className="bg-pink/20 border border-pink/30 rounded-lg px-6 py-3 text-cream hover:bg-pink/30 transition-all flex items-center gap-2"
              >
                <Send size={16} />
                send
              </button>
            </div>
          </div>
        </div>
      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeTaskDetail;
