import React from "react";
import { Bell, UserCircle } from "lucide-react";

interface TechHeaderProps {
  title: string;
  subtitle?: string;
  userName?: string;
  
  showNotifications?: boolean;
  notificationCount?: number;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
}

const TechHeader: React.FC<TechHeaderProps> = ({
  title,
  subtitle,
  userName = "Tech Manager",
  showNotifications = true,
  notificationCount = 0,
  onNotificationClick,
  onProfileClick
}) => {

  return (
    <header
      className="w-full bg-gray/80 border-b border-gray/30 backdrop-blur-md flex items-center justify-between px-6 py-4 sticky top-0 z-50 mb-10"
      style={{ fontFamily: "var(--font-Poppins)" }}
    >
      {/* Left Section - Title */}
      <div>
        <h2 className="text-lg font-semibold text-cream tracking-wide">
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
            className="relative text-cream/80 hover:text-cream transition-all"
            onClick={onNotificationClick}
          >
            <Bell size={20} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cream rounded-full"></span>
            )}
          </button>
        )}

        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={onProfileClick}
        >
          <UserCircle size={28} className="text-cream" />
          <div className="hidden md:block">
            <span className="block text-cream/80 text-sm">
              {userName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TechHeader;
