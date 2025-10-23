
import React, { useState, useEffect } from "react";
import SupportLayout from "../SupportLayout";
import { LogIn, LogOut, Clock, Plus } from "lucide-react";

// Mock data for support dashboard stats
const mockSupportStats = [
  { label: "new project", value: "+1", icon: <Plus size={20} />, bgColor: "bg-green/20", textColor: "text-green", borderColor: "border-green/40" },
  { label: "active projects", value: "30", bgColor: "bg-pink/20", textColor: "text-pink", borderColor: "border-pink/40" },
  { label: "my upsell", value: "25", bgColor: "bg-cream/20", textColor: "text-cream", borderColor: "border-cream/40" },
  { label: "schedule recurring", value: "+5", icon: <Plus size={20} />, bgColor: "bg-black/20", textColor: "text-cream", borderColor: "border-black/40" },
];

const SupportDash: React.FC = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);
  const [workTime, setWorkTime] = useState("00:00:00");

  // Timer effect for work time tracking
  useEffect(() => {
    let interval: number;
    
    if (isCheckedIn && checkInTime) {
      interval = window.setInterval(() => {
        const now = new Date();
        const diff = now.getTime() - checkInTime.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setWorkTime(
          `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      }, 1000);
    }

    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isCheckedIn, checkInTime]);

  // Handle check in/out
  const handleCheckInOut = () => {
    if (!isCheckedIn) {
      // Check in
      const now = new Date();
      setIsCheckedIn(true);
      setCheckInTime(now);
      setWorkTime("00:00:00");
    } else {
      // Check out
      setIsCheckedIn(false);
      setCheckInTime(null);
      setWorkTime("00:00:00");
    }
  };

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
      {/* Header Section with Check In/Out */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {/* Check In/Out Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleCheckInOut}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                !isCheckedIn
                  ? 'bg-green/20 hover:bg-green/30 text-green border border-green/40'
                  : 'bg-pink/20 hover:bg-pink/30 text-pink border border-pink/40'
              }`}
            >
              {!isCheckedIn ? (
                <>
                  <LogIn size={18} />
                  check in
                </>
              ) : (
                <>
                  <LogOut size={18} />
                  check out
                </>
              )}
            </button>

            {/* Work Timer */}
            {isCheckedIn && (
              <div className="flex items-center gap-2 bg-black/40 border border-green/30 rounded-lg px-3 py-2">
                <Clock size={16} className="text-green" />
                <span className="text-cream font-mono text-sm">{workTime}</span>
              </div>
            )}

            {/* Status Indicator */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isCheckedIn ? 'bg-green' : 'bg-black'}`}></div>
              <span className="text-sm text-cream/80">
                {isCheckedIn ? 'Active' : 'Offline'}
              </span>
            </div>
          </div>

          {/* Notifications Button */}
          <button className="bg-black/40 border border-cream/20 rounded-lg px-4 py-2 text-cream hover:border-green/40 transition-colors">
            notifications
          </button>
        </div>
      </div>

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

      {/* Additional Stats Row */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
          <h4 className="text-lg font-semibold text-pink mb-2">Today's Tasks</h4>
          <p className="text-3xl font-bold text-green">12</p>
          <p className="text-cream/60 text-sm">8 completed, 4 pending</p>
        </div>
        <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
          <h4 className="text-lg font-semibold text-pink mb-2">Client Satisfaction</h4>
          <p className="text-3xl font-bold text-green">98%</p>
          <p className="text-cream/60 text-sm">Based on recent feedback</p>
        </div>
        <div className="bg-linear-to-br from-black/80 via-green/40 to-pink/20 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-lg rounded-bl-lg p-6 text-center">
          <h4 className="text-lg font-semibold text-pink mb-2">Response Time</h4>
          <p className="text-3xl font-bold text-pink">2.5h</p>
          <p className="text-cream/60 text-sm">Average response time</p>
        </div>
      </div>
    </SupportLayout>
  );
};

export default SupportDash;
