import React from "react";
import { useLocation } from "react-router-dom";
import Header from "../../common/Header";
import Sidebar, { type MenuItem } from "../../common/SideBar";
import BusinessActions from "../../common/BusinessActions";
import {
  Home,
  Users,
  BarChart3,
  FolderOpen,
  MessageSquare,
  Building2,
  FileText,
  UserCheck,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  userName?: string;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  notificationCount?: number;
  onBusinessAdded?: (business: any) => void;
  onBusinessUpdated?: (business: any) => void;
  selectedBusiness?: any;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  title,
  subtitle,
  userName = "Admin",
  onNotificationClick,
  onProfileClick,
  notificationCount = 0,
  onBusinessAdded,
  onBusinessUpdated,
  selectedBusiness
}) => {
  const location = useLocation();
  const isBusinessDirectory = location.pathname === '/admin/directory';
  // Admin menu items - consistent across all admin screens
  const adminMenuItems: MenuItem[] = [
    { label: "Dashboard", icon: <Home size={18} />, path: "/admin/dashboard" },
    { 
      label: "Projects", 
      icon: <FolderOpen size={18} />, 
      path: "/admin/projects",
      badge: "15" // Active projects count
    },
    { 
      label: "Users & Employees", 
      icon: <Users size={18} />, 
      path: "/admin/users",
      badge: "28" // Total employees
    },
    { 
      label: "Customers", 
      icon: <UserCheck size={18} />, 
      path: "/admin/customers",
      badge: "42" // Total customers
    },
    { 
      label: "Business Directory", 
      icon: <Building2 size={18} />, 
      path: "/admin/directory",
      badge: "156" // Total directories
    },
    { 
      label: "Chat", 
      icon: <MessageSquare size={18} />, 
      path: "/admin/chat",
      badge: "12" // Unread messages
    },
    { 
      label: "Analytics", 
      icon: <BarChart3 size={18} />, 
      path: "/admin/analytics"
    },
    { 
      label: "Activity Logs", 
      icon: <FileText size={18} />, 
      path: "/admin/logs"
    },
  ];

  // Handle logout
  const handleLogout = () => {
    console.log('Admin logout');
    // Add logout logic here
  };

  return (
    <div className="flex h-screen bg-linear-to-br from-black via-gray to-black text-white">
      <Sidebar 
        menuItems={adminMenuItems}
        title="Logic Camp Admin"
        onLogout={handleLogout}
        userInfo={{
          name: userName,
          role: "administrator"
        }}
        additionalContent={isBusinessDirectory ? (
          <BusinessActions
            onBusinessAdded={onBusinessAdded}
            onBusinessUpdated={onBusinessUpdated}
            selectedBusiness={selectedBusiness}
          />
        ) : undefined}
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

export default AdminLayout;