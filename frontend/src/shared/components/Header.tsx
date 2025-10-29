import React from 'react';
import { Bell, User } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  notificationCount?: number;
  userInfo?: {
    name: string;
    avatar?: string;
  };
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  notificationCount = 0,
  userInfo,
  onNotificationClick,
  onProfileClick,
}) => {
  return (
    <header className="bg-grey border-b border-grey/60 px-6 py-4 font-Poppins">
      <div className="flex items-center justify-between">
        {/* Left side - Title */}
        <div>
          <h1 className="text-2xl font-semibold text-aqua">{title}</h1>
          {subtitle && (
            <p className="text-sm text-white/70 mt-1">{subtitle}</p>
          )}
        </div>

        {/* Right side - Notifications and Profile */}
        <div className="flex items-center space-x-5">
          {/* Notifications */}
          <button
            onClick={onNotificationClick}
            className="relative p-2 text-white/70 hover:text-aqua hover:bg-aqua/10 rounded-lg transition-colors duration-200"
          >
            <Bell className="w-5 h-5" strokeWidth={2} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-purple text-white text-[10px] font-semibold rounded-full h-5 w-5 flex items-center justify-center">
                {notificationCount > 99 ? '99+' : notificationCount}
              </span>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={onProfileClick}
            className="flex items-center space-x-2 p-2 text-white/70 hover:text-aqua hover:bg-aqua/10 rounded-lg transition-colors duration-200"
          >
            {userInfo?.avatar ? (
              <img
                src={userInfo.avatar}
                alt={userInfo.name}
                className="w-8 h-8 rounded-full border border-aqua/40"
              />
            ) : (
              <User className="w-5 h-5" strokeWidth={2} />
            )}
            {userInfo?.name && (
              <span className="text-sm font-medium">{userInfo.name}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
