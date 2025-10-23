import React from "react";
import TechHeader from "./components/TechHeader";
import Sidebar, { type MenuItem } from "../../common/SideBar";
import {
  Home,
  Users,
  FolderOpen,
  MessageSquare,
} from "lucide-react";

interface TechLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  userName?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  notificationCount?: number;
}

const TechLayout: React.FC<TechLayoutProps> = ({
  children,
  title,
  subtitle,
  userName = "Tech Manager",
  onNotificationClick,
  onProfileClick,
  notificationCount = 0,
}) => {
  // Tech menu items - focused on technical management
  const techMenuItems: MenuItem[] = [
    { label: "Home", icon: <Home size={18} />, path: "/tech/dashboard" },
    { 
      label: "Projects", 
      icon: <FolderOpen size={18} />, 
      path: "/tech/projects",
      badge: "8" // Active projects count
    },
    { 
      label: "Employees", 
      icon: <Users size={18} />, 
      path: "/tech/users",
      badge: "12" // Tech team members
    },
    { 
      label: "Chat", 
      icon: <MessageSquare size={18} />, 
      path: "/tech/chat",
      badge: "3" // Unread messages
    },
  ];

  // Handle logout
  const handleLogout = () => {
    console.log('Tech manager logout');
    // Add logout logic here
  };

  return (
    <div className="flex h-screen bg-linear-to-br from-black via-gray to-black text-white">
      <Sidebar 
        menuItems={techMenuItems}
        title="Logic Camp Tech"
        onLogout={handleLogout}
        userInfo={{
          name: userName,
          role: "tech manager"
        }}
      />
      <div className="flex-1 flex flex-col" style={{ fontFamily: 'var(--font-Poppins)' }}>
        <TechHeader 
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

export default TechLayout;
