
import React from "react";
import SupportLayout from "../SupportLayout";
import { Plus } from "lucide-react";

// Mock data for support dashboard stats
const mockSupportStats = [
  { label: "new project", value: "+1", icon: <Plus size={20} />, bgColor: "bg-green/20", textColor: "text-green", borderColor: "border-green/40" },
  { label: "active projects", value: "30", bgColor: "bg-pink/20", textColor: "text-pink", borderColor: "border-pink/40" },
  { label: "my upsell", value: "25", bgColor: "bg-cream/20", textColor: "text-cream", borderColor: "border-cream/40" },
  { label: "schedule recurring", value: "+5", icon: <Plus size={20} />, bgColor: "bg-black/20", textColor: "text-cream", borderColor: "border-black/40" },
];

const SupportDash: React.FC = () => {

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <SupportLayout
      title="support department dashboard"
      subtitle="Welcome back, Support Manager"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >

      {/* Project Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockSupportStats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} border ${stat.borderColor} rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer`}
          >
            <div className="flex items-center justify-center mb-3">
              {stat.icon && (
                <div className={`${stat.textColor} mb-2`}>
                  {stat.icon}
                </div>
              )}
            </div>
            <h2 className={`text-2xl font-bold ${stat.textColor} mb-2`}>{stat.value}</h2>
            <p className="text-sm text-cream/80 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="w-full">
        {/* Recent Projects - Full Width */}
        <div className="bg-linear-to-br from-black/80 via-green/40 to-black/80 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl p-6 backdrop-blur-md min-h-[500px]">
          <h3 className="text-xl font-bold text-pink mb-6">Recent Projects</h3>
          <div className="space-y-4">
            {[
              { name: "E-commerce Platform", status: "In Progress", client: "ABC Corp", progress: 75 },
              { name: "Mobile App Development", status: "Review", client: "XYZ Ltd", progress: 90 },
              { name: "Website Redesign", status: "Planning", client: "Tech Solutions", progress: 25 },
            ].map((project, index) => (
              <div key={index} className="bg-linear-to-br from-black/60 to-green/30 border border-cream/10 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md p-4 hover:border-green/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-cream font-medium">{project.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-300' :
                    project.status === 'Review' ? 'bg-orange-500/20 text-orange-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-cream/60 text-sm mb-3">{project.client}</p>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <p className="text-cream/60 text-xs mt-1">{project.progress}% Complete</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </SupportLayout>
  );
};

export default SupportDash;
