import React from "react";
import Header from "../../common/Header";
import Sidebar, { type MenuItem } from "../../common/SideBar";
import {
  Home,
  FolderOpen,
  Target,
  TrendingUp,
  RotateCcw,
  MessageSquare,
} from "lucide-react";

interface SupportLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  userName?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  notificationCount?: number;
}

const SupportLayout: React.FC<SupportLayoutProps> = ({
  children,
  title,
  subtitle,
  userName = "Support Manager",
  onNotificationClick,
  onProfileClick,
  notificationCount = 0,
}) => {
  // Support menu items - focused on customer support management
  const supportMenuItems: MenuItem[] = [
    { label: "home", icon: <Home size={18} />, path: "/support/dashboard" },
    { 
      label: "my projects", 
      icon: <FolderOpen size={18} />, 
      path: "/support/projects",
      badge: "30" // Active projects count
    },
    { 
      label: "goals", 
      icon: <Target size={18} />, 
      path: "/support/goals"
    },
    { 
      label: "my upsell", 
      icon: <TrendingUp size={18} />, 
      path: "/support/upsell",
      badge: "25" // Upsell opportunities
    },
    { 
      label: "Recurring", 
      icon: <RotateCcw size={18} />, 
      path: "/support/recurring",
      badge: "5" // Recurring projects
    },
    { 
      label: "chat", 
      icon: <MessageSquare size={18} />, 
      path: "/support/chat"
    },
  ];

  // Handle logout
  const handleLogout = () => {
    console.log('Support manager logout');
    // Add logout logic here
  };

  return (
    <div className="flex h-screen bg-linear-to-br from-black via-gray to-black text-white">
      <Sidebar 
        menuItems={supportMenuItems}
        title="Logic Camp"
        onLogout={handleLogout}
        userInfo={{
          name: userName,
          role: "support manager"
        }}
      />
      <div className="flex-1 flex flex-col" style={{ fontFamily: 'var(--font-Poppins)' }}>
        <Header 
          title={title}
          subtitle={subtitle}
          userName={userName}
          showNotifications={true}
          notificationCount={notificationCount}
          onNotificationClick={onNotificationClick}
          onProfileClick={onProfileClick}
        />
        <main className="flex-1 p-3 overflow-y-scroll sidebar-thin-border">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SupportLayout;
