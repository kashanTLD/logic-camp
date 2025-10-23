import React from "react";
import { Bell, UserCircle } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  
  showNotifications?: boolean;
  notificationCount?: number;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  userName = "User",
  showNotifications = true,
  notificationCount = 0,
  onNotificationClick,
  onProfileClick
}) => {
  return (
    <header
      className="w-full bg-linear-to-r from-black/90 via-green/70 to-black/90 border-b border-green/30 backdrop-blur-md flex items-center justify-between px-6 py-4 sticky top-0 z-50 mb-10"
      style={{ fontFamily: "var(--font-Poppins)" }}
    >
      {/* Left Section - Title */}
      <div>
        <h2 className="text-lg font-semibold text-pink tracking-wide">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-cream/60">{subtitle}</p>
        )}
      </div>

    

      {/* Right Section - Notifications & Profile */}
      <div className="flex items-center gap-5">
        {showNotifications && (
          <button 
            className="relative text-cream/80 hover:text-green transition-all"
            onClick={onNotificationClick}
          >
            <Bell size={20} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pink rounded-full"></span>
            )}
          </button>
        )}

        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={onProfileClick}
        >
          <UserCircle size={28} className="text-green" />
          <span className="hidden md:inline text-cream/80 text-sm">
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
