import React from "react";
import Header from "../../../common/Header";
import Sidebar, { type MenuItem } from "../../../common/SideBar";
import {
  Home,
  Users,
  Target,
  MessageSquare,
  TrendingUp,
  Calendar,
  Phone,
  FileText,
  DollarSign,
} from "lucide-react";

const SalesDash: React.FC = () => {
  // Sales-specific menu items
  const salesMenuItems: MenuItem[] = [
    { label: "Dashboard", icon: <Home size={18} />, path: "/sales/dashboard" },
    { 
      label: "My Leads", 
      icon: <Users size={18} />, 
      path: "/sales/leads",
      badge: "8" // Active leads
    },
    { 
      label: "Prospects", 
      icon: <Target size={18} />, 
      path: "/sales/prospects",
      badge: "15" // New prospects
    },
    { 
      label: "Call Schedule", 
      icon: <Calendar size={18} />, 
      path: "/sales/schedule",
      badge: "3" // Today's calls
    },
    { 
      label: "Call Logs", 
      icon: <Phone size={18} />, 
      path: "/sales/calls"
    },
    { 
      label: "Performance", 
      icon: <TrendingUp size={18} />, 
      path: "/sales/performance"
    },
    { 
      label: "Commission", 
      icon: <DollarSign size={18} />, 
      path: "/sales/commission"
    },
    { 
      label: "Messages", 
      icon: <MessageSquare size={18} />, 
      path: "/sales/messages",
      badge: "5" // Unread messages
    },
    { 
      label: "Reports", 
      icon: <FileText size={18} />, 
      path: "/sales/reports"
    },
  ];

  // Handle logout
  const handleLogout = () => {
    console.log('Sales logout');
    // Add logout logic here
  };

  // Handle menu item clicks
  const handleMenuClick = (path: string) => {
    console.log('Navigate to:', path);
    // Add navigation logic here
  };

  // Handle header actions
  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // Add search logic here
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    // Add profile logic here
  };

  // Add click handlers to menu items
  const menuItemsWithHandlers = salesMenuItems.map(item => ({
    ...item,
    onClick: () => handleMenuClick(item.path)
  }));

  return (
    <div className="flex min-h-screen bg-linear-to-br from-black via-gray to-black text-white">
      <Sidebar 
        menuItems={menuItemsWithHandlers}
        title="Logic Camp Sales"
        onLogout={handleLogout}
        userInfo={{
          name: "Sales Agent",
          role: "sales"
        }}
      />
      <div className="flex-1 flex flex-col p-8" style={{ fontFamily: 'var(--font-Poppins)' }}>
        {/* Header */}
        <Header 
          title="Sales Dashboard"
          subtitle="Welcome back, Sales Agent"
          userName="Sales Agent"
          showSearch={true}
          showNotifications={true}
          notificationCount={5}
          onSearch={handleSearch}
          onNotificationClick={handleNotificationClick}
          onProfileClick={handleProfileClick}
        />

        {/* Sales Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center">
            <p className="text-sm text-white/70 mb-1">My Leads</p>
            <h2 className="text-xl font-semibold text-parrot">23</h2>
          </div>
          <div className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center">
            <p className="text-sm text-white/70 mb-1">Conversions</p>
            <h2 className="text-xl font-semibold text-parrot">8</h2>
          </div>
          <div className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center">
            <p className="text-sm text-white/70 mb-1">This Month</p>
            <h2 className="text-xl font-semibold text-parrot">$12,500</h2>
          </div>
          <div className="bg-black/50 border border-gray/40 rounded-xl p-4 text-center">
            <p className="text-sm text-white/70 mb-1">Commission</p>
            <h2 className="text-xl font-semibold text-parrot">$2,500</h2>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-black/40 border border-gray/40 rounded-2xl p-6 backdrop-blur-md">
          <h3 className="text-lg font-medium text-white/90 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray/20 rounded-lg">
              <div className="w-2 h-2 bg-parrot rounded-full"></div>
              <span className="text-white/80">Called John Doe - Interested in web development</span>
              <span className="text-parrot text-sm ml-auto">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray/20 rounded-lg">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-white/80">Email sent to ABC Corp - Follow up scheduled</span>
              <span className="text-parrot text-sm ml-auto">4 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray/20 rounded-lg">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-white/80">Lead converted - XYZ Company signed contract</span>
              <span className="text-parrot text-sm ml-auto">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesDash;
