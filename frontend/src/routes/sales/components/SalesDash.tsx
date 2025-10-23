import React, { useState, useEffect } from "react";
import SalesLayout from "../SalesLayout";
import { LogIn, LogOut, Clock } from "lucide-react";

// Mock data for calls today table
const mockCallsData = [
  {
    id: 1,
    customer_name: "John Smith",
    details: "Follow up on web development project",
    number: "+1 (555) 123-4567",
    status: "Completed"
  },
  {
    id: 2,
    customer_name: "Sarah Johnson", 
    details: "Initial consultation for mobile app",
    number: "+1 (555) 234-5678",
    status: "Scheduled"
  },
  {
    id: 3,
    customer_name: "Mike Davis",
    details: "Proposal discussion for e-commerce site",
    number: "+1 (555) 345-6789", 
    status: "In Progress"
  },
  {
    id: 4,
    customer_name: "Emily Wilson",
    details: "Contract negotiation meeting",
    number: "+1 (555) 456-7890",
    status: "Pending"
  },
  {
    id: 5,
    customer_name: "David Brown",
    details: "Technical requirements gathering",
    number: "+1 (555) 567-8901",
    status: "Completed"
  }
];

const SalesDash: React.FC = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);
  const [workTime, setWorkTime] = useState("00:00:00");

  // Update work timer every second when checked in
  useEffect(() => {
    let interval: number;
    
    if (isCheckedIn && checkInTime) {
      interval = window.setInterval(() => {
        const now = new Date();
        const diff = now.getTime() - checkInTime.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setWorkTime(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCheckedIn, checkInTime]);

  const handleCheckIn = () => {
    const now = new Date();
    setIsCheckedIn(true);
    setCheckInTime(now);
    console.log('Checked in at:', now.toLocaleTimeString());
  };

  const handleCheckOut = () => {
    if (checkInTime) {
      console.log('Checked out. Total work time:', workTime);
    }
    setIsCheckedIn(false);
    setCheckInTime(null);
    setWorkTime("00:00:00");
  };

  return (
    <SalesLayout 
      title="Sales Agent Dashboard"
      subtitle="Welcome back, Sales Agent"
    >
      {/* Check-in Section */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          {!isCheckedIn ? (
            <button
              onClick={handleCheckIn}
              className="flex items-center gap-2 bg-cream/20 hover:bg-cream/30 text-cream border border-cream/40 px-6 py-3 rounded-lg transition-all duration-200"
            >
              <LogIn size={18} />
              check-in
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 px-6 py-3 rounded-lg transition-all duration-200"
            >
              <LogOut size={18} />
              check-out
            </button>
          )}
          
          {isCheckedIn && (
            <div className="flex items-center gap-2 bg-black/40 border border-cream/30 rounded-lg px-4 py-3">
              <Clock size={16} className="text-cream" />
              <span className="font-mono text-cream">{workTime}</span>
            </div>
          )}
        </div>

        <div className="text-right">
          <p className="text-cream/60 text-sm">notifications</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-black/40 border border-cream/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-cream text-2xl font-bold mb-1">121</h3>
          <p className="text-cream/70 text-sm">total businesses</p>
        </div>
        <div className="bg-black/40 border border-blue-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-blue-400 text-2xl font-bold mb-1">102</h3>
          <p className="text-cream/70 text-sm">interested leads</p>
        </div>
        <div className="bg-black/40 border border-purple-400/30 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-purple-400 text-2xl font-bold mb-1">54</h3>
          <p className="text-cream/70 text-sm">total sales</p>
        </div>
      </div>

      {/* Calls Today Table */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
        <h3 className="text-lg font-medium text-cream/90 mb-6">calls today</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray/30">
                <th className="text-left text-cream/70 text-sm font-medium pb-4">customer_name</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">details</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">number</th>
                <th className="text-left text-cream/70 text-sm font-medium pb-4">status</th>
              </tr>
            </thead>
            <tbody>
              {mockCallsData.map((call) => (
                <tr key={call.id} className="border-b border-gray/20 hover:bg-gray/10 transition-colors">
                  <td className="py-4 text-cream/90">{call.customer_name}</td>
                  <td className="py-4 text-cream/70">{call.details}</td>
                  <td className="py-4 text-cream/70">{call.number}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      call.status === 'Completed' 
                        ? 'bg-cream/20 text-cream border border-cream/30'
                        : call.status === 'In Progress'
                        ? 'bg-blue-400/20 text-blue-400 border border-blue-400/30'
                        : call.status === 'Scheduled'
                        ? 'bg-purple-400/20 text-purple-400 border border-purple-400/30'
                        : 'bg-orange-400/20 text-orange-400 border border-orange-400/30'
                    }`}>
                      {call.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SalesLayout>
  );
};

export default SalesDash;
