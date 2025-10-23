import React, { useState, useMemo } from "react";
import TechLayout from "../TechLayout";
import { Search, RefreshCw } from "lucide-react";

// Mock data for tech dashboard - in real app this would come from API
const mockTechStats = [
  { label: "Total Projects", value: "15" },
  { label: "Total Projects", value: "8" }, // Active projects
  { label: "completed projects", value: "7" },
  { label: "active tasks", value: "24" },
  { label: "completed tasks", value: "156" },
];

// Mock checked-in employees data
const mockCheckedInEmployees = [
  {
    _id: "1",
    name: "John Smith",
    email: "john.smith@logiccamp.com",
    role: "Frontend Developer",
    designation: "Senior Developer",
    phone_number: "+1-555-0101",
    check_in_time: "09:00 AM",
  },
  {
    _id: "2", 
    name: "Sarah Johnson",
    email: "sarah.johnson@logiccamp.com",
    role: "Backend Developer",
    designation: "Lead Developer",
    phone_number: "+1-555-0102",
    check_in_time: "08:45 AM",
  },
  {
    _id: "3",
    name: "Mike Chen",
    email: "mike.chen@logiccamp.com", 
    role: "Full Stack Developer",
    designation: "Senior Developer",
    phone_number: "+1-555-0103",
    check_in_time: "09:15 AM",
  },
  {
    _id: "4",
    name: "Emily Davis",
    email: "emily.davis@logiccamp.com",
    role: "UI/UX Designer", 
    designation: "Senior Designer",
    phone_number: "+1-555-0104",
    check_in_time: "09:30 AM",
  },
  {
    _id: "5",
    name: "Alex Rodriguez",
    email: "alex.rodriguez@logiccamp.com",
    role: "DevOps Engineer",
    designation: "Senior Engineer", 
    phone_number: "+1-555-0105",
    check_in_time: "08:30 AM",
  },
];

const TechDash: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter employees based on search
  const filteredEmployees = useMemo(() => {
    return mockCheckedInEmployees.filter((emp) => {
      const matchesSearch = !searchQuery || 
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesSearch;
    });
  }, [searchQuery]);

  // Handle refresh action
  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <TechLayout
      title="Tech Manager Dashboard"
      subtitle="Welcome back, Tech Manager"
      userName="Tech Manager"
      notificationCount={3}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      {/* Stat Cards - Matching the image layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {mockTechStats.map((stat, index) => (
          <div
            key={index}
            className="bg-black/60 border-2 border-white/20 rounded-xl p-6 text-center hover:border-parrot/60 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-white mb-2">{stat.value}</h2>
            <p className="text-sm text-white/80 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Checked-in Employees Table */}
      <div className="bg-black/60 border-2 border-white/20 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">
            checked-in employees ({filteredEmployees.length})
          </h3>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-parrot/20 hover:bg-parrot/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-parrot text-sm transition-colors font-medium"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border-2 border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/50 focus:ring-2 focus:ring-parrot focus:outline-none focus:border-parrot/60 transition-all"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-white text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-white/20 text-white/90">
                <th className="pb-4 px-2 font-bold">name</th>
                <th className="pb-4 px-2 font-bold">email</th>
                <th className="pb-4 px-2 font-bold">role</th>
                <th className="pb-4 px-2 font-bold">designation</th>
                <th className="pb-4 px-2 font-bold">phone number</th>
                <th className="pb-4 px-2 font-bold">check-in time</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? filteredEmployees.map((emp) => (
                <tr
                  key={emp._id}
                  className="border-b border-white/10 hover:bg-white/5 transition-all"
                >
                  <td className="py-4 px-2 font-medium text-white">{emp.name}</td>
                  <td className="py-4 px-2 text-white/80">{emp.email}</td>
                  <td className="py-4 px-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-parrot/20 text-parrot border border-parrot/30">
                      {emp.role}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-white/80">{emp.designation}</td>
                  <td className="py-4 px-2 text-white/80">{emp.phone_number}</td>
                  <td className="py-4 px-2 text-parrot font-medium">{emp.check_in_time}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-white/60">
                    {searchQuery 
                      ? "No employees found matching your search" 
                      : "No employees checked in"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </TechLayout>
  );
};

export default TechDash;