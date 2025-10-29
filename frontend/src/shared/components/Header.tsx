import React from 'react';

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
  onProfileClick
}) => {
  return (
    <header className="bg-grey border-b border-grey/50 px-6 py-4" style={{ backgroundColor: 'var(--color-grey)' }}>
      <div className="flex items-center justify-between">
        {/* Left side - Title */}
        <div>
          <h1 className="text-2xl font-bold text-white font-Poppins" style={{ fontFamily: 'var(--font-Poppins)' }}>{title}</h1>
          {subtitle && (
            <p className="text-sm text-white/70 mt-1 font-Poppins" style={{ fontFamily: 'var(--font-Poppins)' }}>{subtitle}</p>
          )}
        </div>

        {/* Right side - Notifications and Profile */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button
            onClick={onNotificationClick}
            className="relative p-2 text-white/70 hover:text-white rounded-lg transition-colors"
            style={{ 
              backgroundColor: 'transparent',
              ':hover': { backgroundColor: 'rgba(0, 206, 175, 0.1)' }
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 206, 175, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5V3h0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            </svg>
            {notificationCount > 0 && (
              <span 
                className="absolute -top-1 -right-1 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-red)' }}
              >
                {notificationCount > 99 ? '99+' : notificationCount}
              </span>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={onProfileClick}
            className="flex items-center space-x-2 p-2 text-white/70 hover:text-white rounded-lg transition-colors"
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 206, 175, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            {userInfo?.avatar ? (
              <img
                src={userInfo.avatar}
                alt={userInfo.name}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
            {userInfo?.name && (
              <span className="text-sm font-medium font-Poppins" style={{ fontFamily: 'var(--font-Poppins)' }}>{userInfo.name}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
