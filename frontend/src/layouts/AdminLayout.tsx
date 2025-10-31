import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../shared/components/Header';
import Sidebar from '../shared/components/Sidebar';

const AdminLayout: React.FC = () => {
  const location = useLocation();

  // Map path to titles dynamically
  const pathTitleMap: Record<string, string> = {
    '/admin/dashboard': 'Dashboard',
    '/admin/projects': 'Projects',
    '/admin/services': 'Services',
    '/admin/employees': 'Employees',
    '/admin/business-directories': 'Business Directories',
    '/admin/sales': 'Sales',
    '/admin/upsells': 'Upsells',
    '/admin/recurrings': 'Recurrings',
    '/admin/customers': 'Customers',
    '/admin/stats': 'Stats',
    '/admin/chat': 'Chat',
    '/admin/activity-logs': 'Activity Logs',
  };

  const title = pathTitleMap[location.pathname] || '';

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'home', href: '/admin/dashboard', isActive: title === 'Dashboard' },
    { id: 'projects', label: 'Projects', icon: 'folder', href: '/admin/projects', isActive: title === 'Projects' },
    { id: 'services', label: 'Services', icon: 'settings', href: '/admin/services', isActive: title === 'Services' },
    { id: 'employee', label: 'Employees', icon: 'users', href: '/admin/employees', isActive: title === 'Employees' },
    { id: 'business-directories', label: 'Business Directories', icon: 'building', href: '/admin/business-directories', isActive: title === 'Business Directories' },
    { id: 'sales', label: 'Sales', icon: 'chart', href: '/admin/sales', isActive: title === 'Sales' },
    { id: 'upsells', label: 'Upsells', icon: 'bar-chart-2', href: '/admin/upsells', isActive: title === 'Upsells' },
    { id: 'recurrings', label: 'Recurrings', icon: 'repeat', href: '/admin/recurrings', isActive: title === 'Recurrings' },
    { id: 'customers', label: 'Customers', icon: 'user-check', href: '/admin/customers', isActive: title === 'Customers' },
    { id: 'stats', label: 'Stats', icon: 'bar-chart-2', href: '/admin/stats', isActive: title === 'Stats' },
    { id: 'chat', label: 'Chat', icon: 'message', href: '/admin/chat', isActive: title === 'Chat' },
    { id: 'activity-logs', label: 'Activity Logs', icon: 'list', href: '/admin/activity-logs', isActive: title === 'Activity Logs' },
  ];

  const handleSidebarClick = (item: any) => {
    window.location.href = item.href;
  };

  return (
    <div className="flex min-h-screen bg-grey/98 text-white font-Poppins">
      {/* Sidebar */}
      <Sidebar
        heading="Admin Panel"
        items={sidebarItems}
        onItemClick={handleSidebarClick}
        className="shrink-0"
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <Header
          title={title}
          subtitle=""
          notificationCount={3}
          userInfo={{ name: 'Kashan', avatar: '/images/avatar.png' }}
          onNotificationClick={() => alert('Notifications clicked!')}
          onProfileClick={() => alert('Profile clicked!')}
        />

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet /> {/* Render nested routes here */}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
