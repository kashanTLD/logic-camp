import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  notificationCount?: number;
  userInfo?: {
    name: string;
    avatar?: string;
  };
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onSidebarItemClick?: (item: any) => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  title = "Admin Dashboard",
  subtitle = "Manage your business operations",
  notificationCount = 0,
  userInfo = { name: "Admin User" },
  onNotificationClick,
  onProfileClick,
  onSidebarItemClick
}) => {
  const { logout } = useAuth();

  const handleProfileClick = async () => {
    if (onProfileClick) {
      onProfileClick();
    } else {
      // Default action: logout
      try {
        await logout();
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
  };
  return (
    <div className="flex h-screen" style={{ backgroundColor: '#1a1a1a' }}>
      {/* Sidebar */}
      <Sidebar onItemClick={onSidebarItemClick} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          title={title}
          subtitle={subtitle}
          notificationCount={notificationCount}
          userInfo={userInfo}
          onNotificationClick={onNotificationClick}
          onProfileClick={handleProfileClick}
        />
        
        {/* Page Content */}
        <main 
          className="flex-1 overflow-x-hidden overflow-y-auto p-6"
          style={{ backgroundColor: '#1a1a1a' }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
