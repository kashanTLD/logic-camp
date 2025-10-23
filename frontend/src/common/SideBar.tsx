import React, { useState } from "react";
import {
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

// Define the interface for menu items
export interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string | number;
  onClick?: () => void;
}

// Define the interface for Sidebar props
interface SidebarProps {
  menuItems: MenuItem[];
  title?: string;
  onLogout?: () => void;
  defaultOpen?: boolean;
  userInfo?: {
    name: string;
    role: string;
    avatar?: string;
  };
  additionalContent?: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  menuItems, 
  title = "Logic Camp", 
  onLogout,
  defaultOpen = true,
  userInfo,
  additionalContent
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-20"
      } h-screen overflow-y-scroll bg-linear-to-b from-black/90 via-green/60 to-black/90 border-r border-green/20 backdrop-blur-md transition-all duration-300 flex flex-col sidebar-thin-border`}
      style={{ fontFamily: "var(--font-Poppins)" }}
    >
      {/* Header / Logo */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-green/30">
        <h1
          className={`text-pink font-semibold text-lg transition-all ${
            !isOpen && "hidden"
          }`}
        >
          {title}
        </h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-cream hover:text-green transition-all"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* User Info */}
      {userInfo && isOpen && (
        <div className="px-5 py-3 border-b border-green/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green/20 rounded-full flex items-center justify-center">
              <span className="text-green font-semibold text-sm">
                {userInfo.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-cream font-medium text-sm">{userInfo.name}</p>
              <p className="text-cream/60 text-xs capitalize">{userInfo.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <nav className="flex-1 mt-6 space-y-1 px-3">
        {menuItems.map((item, index) => (
          <Link  to={item.path}
            key={index}
            className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-green/20 rounded-xl w-full text-left text-cream/90 transition-all group"
            title={!isOpen ? item.label : undefined}
            onClick={item.onClick}
          >
            <div className="flex items-center gap-3">
              <span className="text-cream/80 group-hover:text-green transition-colors">
                {item.icon}
              </span>
              {isOpen && (
                <span className="font-medium text-sm">{item.label}</span>
              )}
            </div>
            
            {/* Badge for notifications/counts */}
            {item.badge && isOpen && (
              <span className="bg-green text-cream text-xs font-semibold px-2 py-1 rounded-full min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
            
            {/* Small dot indicator when collapsed */}
            {item.badge && !isOpen && (
              <span className="bg-green w-2 h-2 rounded-full"></span>
            )}
          </Link>
        ))}
      </nav>
      {/* Logout */}
      <div className="mt-auto px-5 mb-6">
        <button 
          className="flex items-center gap-3 px-3 py-3 w-full text-left rounded-xl hover:bg-pink/20 text-pink transition-all"
          onClick={onLogout}
        >
          <LogOut size={18} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
