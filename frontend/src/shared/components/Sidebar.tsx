import React from 'react';
import {
  Home,
  Users,
  Folder,
  BarChart2,
  MessageSquare,
  UserCheck,
  Building,
  Activity,
  Plus,
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
  isActive?: boolean;
}

interface SidebarProps {
  heading?: string;
  items: SidebarItem[];
  onItemClick?: (item: SidebarItem) => void;
  className?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  home: <Home className="w-5 h-5" />,
  users: <Users className="w-5 h-5" />,
  folder: <Folder className="w-5 h-5" />,
  chart: <BarChart2 className="w-5 h-5" />,
  message: <MessageSquare className="w-5 h-5" />,
  'user-check': <UserCheck className="w-5 h-5" />,
  building: <Building className="w-5 h-5" />,
  activity: <Activity className="w-5 h-5" />,
  default: <Plus className="w-5 h-5" />,
};

const Sidebar: React.FC<SidebarProps> = ({
  heading,
  items,
  onItemClick,
  className = '',
}) => {
  const handleItemClick = (item: SidebarItem) => {
    onItemClick?.(item);
  };

  return (
    <aside
      className={`w-64 min-h-screen bg-grey text-white border-r border-grey/70 sidebar-thin-border ${className}`}
    >
      <div className="p-6 font-Poppins">
        {heading && (
          <h2 className="text-lg font-semibold text-aqua mb-6 tracking-wide uppercase">
            {heading}
          </h2>
        )}

        <div className="space-y-2">
          {items.map((item) => {
            const isActive = item.isActive;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md text-left font-medium transition-all duration-200
                  ${
                    isActive
                      ? 'bg-aqua text-white shadow-md shadow-aqua/30'
                      : 'text-gray-300 hover:text-aqua hover:bg-aqua/10'
                  }`}
              >
                {iconMap[item.icon] || iconMap.default}
                <span className="flex-1">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="bg-purple text-white text-xs font-semibold rounded-full px-2 py-0.5 min-w-[20px] text-center">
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
