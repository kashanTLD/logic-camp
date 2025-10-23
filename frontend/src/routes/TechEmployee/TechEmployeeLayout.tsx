import React, { useState, useEffect } from 'react';
import { 
  Home, 
  FolderOpen, 
  MessageCircle,
  Clock,
  Bell,
  UserCircle
} from 'lucide-react';
import Sidebar, { type MenuItem } from '../../common/SideBar';

interface TechEmployeeLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const TechEmployeeLayout: React.FC<TechEmployeeLayoutProps> = ({ 
  children, 
  title = "Tech Employee Dash Board",
  subtitle 
}) => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [workTime, setWorkTime] = useState('00:00:00');
  const [checkInTime, setCheckInTime] = useState<Date | null>(null);

  // Sidebar menu items
  const menuItems: MenuItem[] = [
    { label: 'MyBoard', icon: <Home size={18} />, path: '/tech-employee/dashboard' },
    { label: 'My projects', icon: <FolderOpen size={18} />, path: '/tech-employee/projects' },
    { label: 'Chat', icon: <MessageCircle size={18} />, path: '/tech-employee/chat' }
  ];

  // Timer effect
  useEffect(() => {
    let interval: number;
    if (isCheckedIn && checkInTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = now.getTime() - checkInTime.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setWorkTime(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCheckedIn, checkInTime]);

  const handleCheckIn = () => {
    if (!isCheckedIn) {
      setIsCheckedIn(true);
      setCheckInTime(new Date());
    } else {
      setIsCheckedIn(false);
      setCheckInTime(null);
      setWorkTime('00:00:00');
    }
  };

  return (
    <div className="flex h-screen bg-black" style={{ fontFamily: 'var(--font-Poppins)' }}>
      {/* Sidebar */}
      <Sidebar 
        menuItems={menuItems}
        title="Logic Camp"
        userInfo={{
          name: "Tech Employee",
          role: "tech"
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Custom Header with Check-in */}
        <header className="w-full bg-linear-to-r from-black/90 via-green/70 to-black/90 border-b border-green/30 backdrop-blur-md flex items-center justify-between px-6 py-4 sticky top-0 z-50">
          {/* Left - Title */}
          <div>
            <h2 className="text-lg font-semibold text-pink tracking-wide">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-cream/60">{subtitle}</p>
            )}
          </div>

          {/* Center - Check-in Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleCheckIn}
              className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                !isCheckedIn 
                  ? 'bg-green/20 hover:bg-green/30 text-green border-green/40'
                  : 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border-red-500/40'
              }`}
            >
              {!isCheckedIn ? 'check in' : 'check out'}
            </button>
            
            {isCheckedIn && (
              <div className="flex items-center gap-2 bg-black/40 border border-green/30 rounded-lg px-3 py-2">
                <Clock size={16} className="text-green" />
                <span className="text-cream font-mono text-sm">{workTime}</span>
              </div>
            )}
          </div>

          {/* Right - Notification and Profile */}
          <div className="flex items-center gap-5">
            <button className="relative text-cream/80 hover:text-green transition-all">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pink rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 cursor-pointer">
              <UserCircle size={28} className="text-green" />
              <span className="hidden md:inline text-cream/80 text-sm">
                Tech Employee
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto chat-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default TechEmployeeLayout;
