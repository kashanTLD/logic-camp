import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import FileUpload from "./FileUpload";
import AddGoalModal from "./AddGoalModal";
import type { Project } from "../types/project";

// Extended interface for display purposes
interface ProjectEditData extends Omit<Project, '_id' | 'customer_id' | 'manager_id' | 'support_id' | 'status' | 'services' | 'goals'> {
  _id: string;
  customer_id: string;
  manager_id: string;
  support_id: string;
  status_name: string;
  customer_name?: string;
  manager_name?: string;
  support_name?: string;
  service_names?: string[];
}

// Goal interface for display
interface GoalDisplayData {
  _id: string;
  title: string;
  description: string;
  expected_revenue: number;
  project_amount: number;
  completed: boolean;
  support_employee_id?: string;
  support_employee_name?: string;
  deadline?: Date;
  created_at: Date;
  updated_at: Date;
}

interface ProjectEditProps {
  Layout: React.ComponentType<{
    title: string;
    subtitle: string;
    userName: string;
    notificationCount: number;
    onNotificationClick: () => void;
    onProfileClick: () => void;
    children: React.ReactNode;
  }>;
  basePath: string; // e.g., "/admin" or "/tech"
  userName?: string;
}

const ProjectEdit: React.FC<ProjectEditProps> = ({ 
  Layout, 
  basePath, 
  userName = "User" 
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Sample project data using the actual model structure
  const [project, setProject] = useState<ProjectEditData>({
    _id: id || "1",
    name: "E-commerce Website Development",
    description: "Complete e-commerce platform with payment integration and inventory management",
    status_name: "in_progress",
    priority: "high",
    total_amount: 25000,
    sale_price: 22000,
    monthly_recurring_amount: 500,
    monthly_recurring_date: new Date("2024-12-15"),
    end_date: new Date("2024-12-15"),
    customer_id: "cust_001",
    customer_name: "ABC Corporation",
    manager_id: "mgr_001",
    manager_name: "John Smith",
    support_id: "sup_001",
    support_name: "Sarah Johnson",
    service_names: ["Web Development", "E-commerce", "Payment Integration"],
    activation_date: new Date("2024-10-01"),
    customer_reviews: "Great progress so far, very satisfied with the team's work.",
    support_reviews: "Client is responsive and provides clear feedback.",
    tech_reviews: "Technical requirements are well-defined, good architecture.",
    created_at: new Date("2024-10-01"),
    updated_at: new Date("2024-10-20")
  });

  // Goals state using model structure
  const [goals, setGoals] = useState<GoalDisplayData[]>([
    {
      _id: "1",
      title: "Frontend Development",
      description: "Complete React frontend with responsive design",
      expected_revenue: 8000,
      project_amount: 7500,
      completed: true,
      support_employee_id: "sup_001",
      support_employee_name: "Sarah Johnson",
      deadline: new Date("2024-11-15"),
      created_at: new Date("2024-10-01"),
      updated_at: new Date("2024-10-15")
    },
    {
      _id: "2",
      title: "Backend API Development",
      description: "RESTful API with authentication and database integration",
      expected_revenue: 10000,
      project_amount: 9500,
      completed: false,
      support_employee_id: "sup_002",
      support_employee_name: "Michael Brown",
      deadline: new Date("2024-12-01"),
      created_at: new Date("2024-10-05"),
      updated_at: new Date("2024-10-20")
    },
    {
      _id: "3",
      title: "Payment Integration",
      description: "Stripe and PayPal payment gateway integration",
      expected_revenue: 4000,
      project_amount: 3800,
      completed: false,
      support_employee_id: "sup_001",
      support_employee_name: "Sarah Johnson",
      deadline: new Date("2024-11-30"),
      created_at: new Date("2024-10-10"),
      updated_at: new Date("2024-10-18")
    }
  ]);

  const [showAddGoal, setShowAddGoal] = useState(false);

  // Handle form changes
  const handleProjectChange = (field: keyof ProjectEditData, value: any) => {
    setProject(prev => ({ ...prev, [field]: value }));
  };

  // Handle goal completion toggle
  const toggleGoalCompletion = (goalId: string) => {
    setGoals(prev => prev.map(goal => 
      goal._id === goalId ? { ...goal, completed: !goal.completed, updated_at: new Date() } : goal
    ));
  };

  // Handle add goal from modal
  const handleAddGoal = async (goalData: any) => {
    const goal: GoalDisplayData = {
      _id: Date.now().toString(),
      title: goalData.title,
      description: goalData.description,
      expected_revenue: 0, // Default value since removed from modal
      project_amount: 0, // Default value since removed from modal
      support_employee_id: "", // Default value since removed from modal
      deadline: goalData.end_date ? new Date(goalData.end_date) : undefined,
      completed: false,
      created_at: goalData.create_date ? new Date(goalData.create_date) : new Date(),
      updated_at: new Date()
    };
    setGoals(prev => [...prev, goal]);
  };

  // Remove goal
  const removeGoal = (goalId: string) => {
    setGoals(prev => prev.filter(goal => goal._id !== goalId));
  };

  // Navigate to edit goal page
  const navigateToEditGoal = (goalId: string) => {
    navigate(`${basePath}/projects/${id}/goals/${goalId}/edit`);
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving project:', project);
    console.log('Saving goals:', goals);
    // Add save logic here
    navigate(`${basePath}/projects`);
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <Layout
      title="Project Edit"
      subtitle="Edit project details and manage goals"
      userName={userName}
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(`${basePath}/projects`)}
          className="flex items-center gap-2 text-parrot hover:text-parrot/80 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>← projects</span>
        </button>
      </div>

      {/* Project Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-parrot mb-2">project {id}</h1>
        <div className="flex gap-4 mb-4">
          <button 
            onClick={() => navigate(`${basePath}/projects/${id}/recurring`)}
            className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-lg text-sm hover:bg-parrot/30 transition-colors"
          >
            view recurring
          </button>
          <button 
            onClick={() => navigate(`${basePath}/projects/${id}/upsells`)}
            className="bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-lg text-sm hover:bg-parrot/30 transition-colors"
          >
            view project upsells
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Project Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Info Fields */}
          <div className="bg-black/40 border border-gray/40 rounded-2xl p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-cream/70 text-sm mb-2">Start Date</label>
                <input
                  type="date"
                  value={project.created_at.toISOString().split('T')[0]}
                  onChange={(e) => handleProjectChange('created_at', new Date(e.target.value))}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                />
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Manager</label>
                <select 
                  value={project.manager_id}
                  onChange={(e) => handleProjectChange('manager_id', e.target.value)}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                >
                  <option value="mgr_001">John Smith</option>
                  <option value="mgr_002">Emily Davis</option>
                  <option value="mgr_003">David Wilson</option>
                </select>
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Priority</label>
                <select 
                  value={project.priority}
                  onChange={(e) => handleProjectChange('priority', e.target.value)}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">End Date</label>
                <input
                  type="date"
                  value={project.end_date?.toISOString().split('T')[0] || ''}
                  onChange={(e) => handleProjectChange('end_date', new Date(e.target.value))}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-cream/70 text-sm mb-2">Sale in Dollar</label>
                <input
                  type="number"
                  value={project.sale_price || ''}
                  onChange={(e) => handleProjectChange('sale_price', Number(e.target.value))}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                />
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Support</label>
                <select 
                  value={project.support_id}
                  onChange={(e) => handleProjectChange('support_id', e.target.value)}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                >
                  <option value="sup_001">Sarah Johnson</option>
                  <option value="sup_002">Michael Brown</option>
                  <option value="sup_003">Lisa Anderson</option>
                </select>
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Activation Date</label>
                <input
                  type="date"
                  value={project.activation_date ? new Date(project.activation_date).toISOString().split('T')[0] : ''}
                  onChange={(e) => handleProjectChange('activation_date', new Date(e.target.value))}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                />
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Monthly Recurring Amount</label>
                <input
                  type="number"
                  value={project.monthly_recurring_amount || ''}
                  onChange={(e) => handleProjectChange('monthly_recurring_amount', Number(e.target.value))}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-cream/70 text-sm mb-2">Recurring Date (Day of Month)</label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={project.monthly_recurring_date ? new Date(project.monthly_recurring_date).getDate() : ''}
                  onChange={(e) => {
                    const day = parseInt(e.target.value);
                    if (day >= 1 && day <= 31) {
                      const date = new Date();
                      date.setDate(day);
                      handleProjectChange('monthly_recurring_date', date);
                    }
                  }}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                  placeholder="Day (1-31)"
                />
              </div>
              <div>
                <label className="block text-cream/70 text-sm mb-2">Customer</label>
                <input
                  type="text"
                  value={project.customer_name || ''}
                  onChange={(e) => handleProjectChange('customer_name', e.target.value)}
                  className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm"
                  placeholder="Customer name"
                />
              </div>
            </div>
            
            {/* Project Reviews Section */}
            <div className="mt-6">
              <h4 className="text-cream/90 font-medium mb-4">Project Reviews</h4>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-cream/70 text-sm mb-2">Customer Reviews</label>
                  <textarea
                    value={project.customer_reviews || ''}
                    onChange={(e) => handleProjectChange('customer_reviews', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm resize-none"
                    rows={2}
                    placeholder="Customer feedback and reviews"
                  />
                </div>
                <div>
                  <label className="block text-cream/70 text-sm mb-2">Support Reviews</label>
                  <textarea
                    value={project.support_reviews || ''}
                    onChange={(e) => handleProjectChange('support_reviews', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm resize-none"
                    rows={2}
                    placeholder="Support team feedback"
                  />
                </div>
                <div>
                  <label className="block text-cream/70 text-sm mb-2">Technical Reviews</label>
                  <textarea
                    value={project.tech_reviews || ''}
                    onChange={(e) => handleProjectChange('tech_reviews', e.target.value)}
                    className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm resize-none"
                    rows={2}
                    placeholder="Technical team feedback"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Goals Section */}
          <div className="bg-linear-to-br from-black/80 via-green/40 to-black/80 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-6 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-cream">All Goals</h3>
              <button
                onClick={() => setShowAddGoal(true)}
                className="bg-green/20 hover:bg-green/30 text-cream
                 border border-green/40 hover:border-green/60 px-4 py-2 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg text-sm font-medium transition-all duration-200 flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                goals
              </button>
            </div>

            {/* Goals List */}
            <div className="space-y-3">
              {goals.map((goal) => (
                <div key={goal._id} className="bg-black/30 border border-gray/30 rounded-lg p-4">
                  <div className="grid grid-cols-5 gap-4 items-center text-sm">
                    <div className="text-cream/90">{goal.title}</div>
                    <div className="text-cream/70">{goal.description}</div>
                    <div className="text-cream/70">${goal.expected_revenue.toLocaleString()}</div>
                    <div className="text-parrot">${goal.project_amount.toLocaleString()}</div>
                    <div className="text-cream/60 text-xs">
                      {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'No deadline'}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-cream/70">
                        <input
                          type="checkbox"
                          checked={goal.completed}
                          onChange={() => toggleGoalCompletion(goal._id)}
                          className="rounded border-gray/30 bg-black/40 text-parrot focus:ring-parrot"
                        />
                        Completed
                      </label>
                      {goal.support_employee_name && (
                        <span className="text-xs text-cream/50">Assigned: {goal.support_employee_name}</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigateToEditGoal(goal._id)}
                        className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 hover:border-blue-500/60 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeGoal(goal._id)}
                        className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 hover:border-red-500/60 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Discussion */}
          <div className="bg-black/40 border border-gray/40 rounded-2xl p-6">
            <h3 className="text-lg font-medium text-cream/90 mb-4">Project Discussion</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-parrot/20 rounded-full flex items-center justify-center">
                  <span className="text-parrot text-sm font-semibold">A</span>
                </div>
                <div className="flex-1">
                  <div className="bg-black/30 border border-gray/30 rounded-lg p-3">
                    <p className="text-cream/90 text-sm">Initial project requirements discussed with client.</p>
                    <span className="text-cream/50 text-xs">2 hours ago</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-parrot/20 rounded-full flex items-center justify-center">
                  <span className="text-parrot text-sm font-semibold">B</span>
                </div>
                <div className="flex-1">
                  <div className="bg-black/30 border border-gray/30 rounded-lg p-3">
                    <p className="text-cream/90 text-sm">Frontend mockups approved by client.</p>
                    <span className="text-cream/50 text-xs">1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <textarea
                placeholder="Add a message..."
                className="w-full bg-black/40 border border-gray/30 rounded-lg px-3 py-2 text-cream text-sm resize-none"
                rows={3}
              />
              <button className="mt-2 bg-parrot/20 text-parrot border border-parrot/40 px-4 py-2 rounded-lg text-sm hover:bg-parrot/30">
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Files */}
        <div className="space-y-6">
          <div className="bg-black/40 border border-gray/40 rounded-2xl p-6">
            <h3 className="text-lg font-medium text-cream/90 mb-4">Files</h3>
            <div className="mb-4">
              <FileUpload
                title="Upload Reports"
                onFileSelect={(file:any) => console.log("Selected file:", file)}
              />
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="bg-black/30 border border-gray/30 rounded-lg p-3">
                  <div className="w-full h-8 bg-gray/20 rounded"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-parrot hover:bg-parrot/90 text-black font-semibold py-3 px-4 rounded-xl transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Add Goal Modal */}
      <AddGoalModal
        isOpen={showAddGoal}
        onClose={() => setShowAddGoal(false)}
        onSave={handleAddGoal}
        projectName={project.name}
      />
    </Layout>
  );
};

export default ProjectEdit;
