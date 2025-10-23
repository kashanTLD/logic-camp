import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../common/Header';
import Sidebar, { type MenuItem } from '../../common/SideBar';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  Users,
  MessageSquare,
  DollarSign,
  FolderOpen,
  BarChart3
} from 'lucide-react';

interface SalesLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const SalesLayout: React.FC<SalesLayoutProps> = ({ 
  children, 
  title = "Sales Agent Dashboard",
  subtitle = "Welcome back, Sales Agent"
}) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  // Sales-specific menu items matching the reference image
  const salesMenuItems: MenuItem[] = [
    { 
      label: "Home", 
      icon: <Home size={18} />, 
      path: "/sales/dashboard",
      onClick: () => navigate('/sales/dashboard')
    },
    { 
      label: "chat", 
      icon: <MessageSquare size={18} />, 
      path: "/sales/chat",
      onClick: () => navigate('/sales/chat')
    },
    { 
      label: "my directory", 
      icon: <FolderOpen size={18} />, 
      path: "/sales/directory",
      onClick: () => navigate('/sales/directory')
    },
    { 
      label: "+ add lead", 
      icon: <Users size={18} />, 
      path: "/sales/leads/add",
      onClick: () => navigate('/sales/leads/add')
    },
    { 
      label: "stats", 
      icon: <BarChart3 size={18} />, 
      path: "/sales/stats",
      onClick: () => navigate('/sales/stats')
    },
    { 
      label: "my sales", 
      icon: <DollarSign size={18} />, 
      path: "/sales/my-sales",
      onClick: () => navigate('/sales/my-sales')
    }
  ];

  const handleLogout = () => {
    logout();
    navigate('/sales/login');
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    // Add profile logic here
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-black via-gray to-black text-white">
      <Sidebar 
        menuItems={salesMenuItems}
        title="Logic Camp Sales"
        onLogout={handleLogout}
        userInfo={{
          name: user?.name || "Sales Agent",
          role: "sales"
        }}
      />
      <div className="flex-1 flex flex-col p-8" style={{ fontFamily: 'var(--font-Poppins)' }}>
        <Header 
          title={title}
          subtitle={subtitle}
          userName={user?.name || "Sales Agent"}
          showNotifications={true}
          notificationCount={5}
          onNotificationClick={handleNotificationClick}
          onProfileClick={handleProfileClick}
        />
        {children}
      </div>
    </div>
  );
};

export default SalesLayout;
