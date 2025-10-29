import React from 'react';

interface SidebarItem {
  id: string;
  label: string;
  icon: string; // Using string to identify which icon to render
  href: string;
  badge?: number;
  isActive?: boolean;
}

interface SidebarProps {
  items?: SidebarItem[];
  onItemClick?: (item: SidebarItem) => void;
  className?: string;
}

const defaultItems: SidebarItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: 'home',
    href: '/admin',
  },
  {
    id: 'employees',
    label: 'Employees',
    icon: 'users',
    href: '/admin/employees',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'folder',
    href: '/admin/projects',
  },
  {
    id: 'stats',
    label: 'Stats',
    icon: 'chart',
    href: '/admin/stats',
  },
  {
    id: 'chat',
    label: 'Chat',
    icon: 'message',
    href: '/admin/chat',
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: 'user-check',
    href: '/admin/customers',
  },
  {
    id: 'business-directories',
    label: 'Business Directories',
    icon: 'building',
    href: '/admin/business-directories',
  },
  {
    id: 'activity-logs',
    label: 'Activity Logs',
    icon: 'activity',
    href: '/admin/activity-logs',
  },
];

const renderIcon = (iconName: string) => {
  const iconProps = { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" };
  
  switch (iconName) {
    case 'home':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      );
    case 'users':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      );
    case 'folder':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case 'message':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      );
    case 'user-check':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      );
    case 'building':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      );
    case 'activity':
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      );
  }
};

const Sidebar: React.FC<SidebarProps> = ({
  items = defaultItems,
  onItemClick,
  className = ''
}) => {
  const handleItemClick = (item: SidebarItem) => {
    if (onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <aside 
      className={`w-64 min-h-screen border-r border-grey/30 ${className}`}
      style={{ backgroundColor: 'var(--color-grey)' }}
    >
      <div className="p-6">
        <div className="space-y-2">
          {items.map((item) => {
            const isActive = item.isActive;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 font-Poppins"
                style={{
                  backgroundColor: isActive ? 'var(--color-aqua)' : 'transparent',
                  color: isActive ? 'white' : 'rgba(255, 255, 255, 0.7)',
                  fontFamily: 'var(--font-Poppins)'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'rgba(0, 206, 175, 0.1)';
                    e.currentTarget.style.color = 'white';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                  }
                }}
              >
                {renderIcon(item.icon)}
                <span className="flex-1 font-medium">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span 
                    className="text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center"
                    style={{ backgroundColor: 'var(--color-red)' }}
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
