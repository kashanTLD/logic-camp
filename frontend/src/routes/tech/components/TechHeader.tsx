import React, { useState } from "react";
import { Bell, UserCircle, Clock, LogIn, LogOut } from "lucide-react";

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
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);
  const [totalWorkTime, setTotalWorkTime] = useState("00:00:00");

  // Handle check-in
  const handleCheckIn = () => {
    const now = new Date();
    setIsCheckedIn(true);
    setCheckInTime(now);
    console.log(`${userName} checked in at ${now.toLocaleTimeString()}`);
    
    // Start timer for work time tracking
    startWorkTimer(now);
  };

  // Handle check-out
  const handleCheckOut = () => {
    const now = new Date();
    setIsCheckedIn(false);
    
    if (checkInTime) {
      const workDuration = now.getTime() - checkInTime.getTime();
      const hours = Math.floor(workDuration / (1000 * 60 * 60));
      const minutes = Math.floor((workDuration % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((workDuration % (1000 * 60)) / 1000);
      
      console.log(`${userName} checked out at ${now.toLocaleTimeString()}`);
      console.log(`Total work time: ${hours}h ${minutes}m ${seconds}s`);
    }
    
    setCheckInTime(null);
    setTotalWorkTime("00:00:00");
  };

  // Start work timer
  const startWorkTimer = (startTime: Date) => {
    const timer = setInterval(() => {
      const now = new Date();
      const workDuration = now.getTime() - startTime.getTime();
      const hours = Math.floor(workDuration / (1000 * 60 * 60));
      const minutes = Math.floor((workDuration % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((workDuration % (1000 * 60)) / 1000);
      
      setTotalWorkTime(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    }, 1000);

    // Clear timer on component unmount or check-out
    return () => clearInterval(timer);
  };

  return (
    <header
      className="w-full bg-gray/80 border-b border-gray/30 backdrop-blur-md flex items-center justify-between px-6 py-4 sticky top-0 z-50 mb-10"
      style={{ fontFamily: "var(--font-Poppins)" }}
    >
      {/* Left Section - Title */}
      <div>
        <h2 className="text-lg font-semibold text-parrot tracking-wide">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-white/60">{subtitle}</p>
        )}
      </div>

      {/* Center Section - Check-in/Check-out & Timer */}
      <div className="flex items-center gap-6">
        {/* Work Timer */}
        {isCheckedIn && (
          <div className="flex items-center gap-2 bg-black/40 border border-parrot/30 rounded-lg px-3 py-2">
            <Clock size={16} className="text-parrot" />
            <span className="text-parrot font-mono text-sm font-medium">
              {totalWorkTime}
            </span>
          </div>
        )}

        {/* Check-in/Check-out Buttons */}
        <div className="flex items-center gap-3">
          {!isCheckedIn ? (
            <button
              onClick={handleCheckIn}
              className="flex items-center gap-2 bg-parrot/20 hover:bg-parrot/30 text-parrot border border-parrot/40 hover:border-parrot/60 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            >
              <LogIn size={16} />
              Check In
            </button>
          ) : (
            <button
              onClick={handleCheckOut}
              className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 hover:border-red-500/60 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            >
              <LogOut size={16} />
              Check Out
            </button>
          )}
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isCheckedIn ? 'bg-parrot' : 'bg-gray/50'}`}></div>
          <span className="text-xs text-white/60">
            {isCheckedIn ? 'Active' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Right Section - Notifications & Profile */}
      <div className="flex items-center gap-5">
        {showNotifications && (
          <button 
            className="relative text-white/80 hover:text-parrot transition-all"
            onClick={onNotificationClick}
          >
            <Bell size={20} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-parrot rounded-full"></span>
            )}
          </button>
        )}

        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={onProfileClick}
        >
          <UserCircle size={28} className="text-parrot" />
          <div className="hidden md:block">
            <span className="block text-white/80 text-sm">
              {userName}
            </span>
            {isCheckedIn && checkInTime && (
              <span className="block text-xs text-white/50">
                Since {checkInTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TechHeader;
