import React, { useState } from "react";
import TechLayout from "../TechLayout";
import Chat from "../../../common/Chat";

const TechChat: React.FC = () => {
  // Chat type state
  const [activeTab, setActiveTab] = useState<'global' | 'groups' | 'personal'>('personal');

  // Global chat contacts (company-wide announcements, etc.)
  const globalContacts = [
    {
      id: "global1",
      name: "Tech Announcements",
      lastMessage: "New development frameworks approved for use",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 3,
      isOnline: true
    },
    {
      id: "global2",
      name: "Development Updates",
      lastMessage: "Code review guidelines have been updated",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 7,
      isOnline: true
    },
    {
      id: "global3",
      name: "System Maintenance",
      lastMessage: "Server maintenance scheduled for this weekend",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 2,
      isOnline: true
    }
  ];

  // Group chat contacts (project teams, tech departments, etc.)
  const groupContacts = [
    {
      id: "group1",
      name: "Frontend Team",
      lastMessage: "React 18 migration is complete",
      timestamp: new Date(Date.now() - 900000),
      unreadCount: 5,
      isOnline: true
    },
    {
      id: "group2",
      name: "Backend Team",
      lastMessage: "API performance optimizations deployed",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 3,
      isOnline: true
    },
    {
      id: "group3",
      name: "DevOps Team",
      lastMessage: "CI/CD pipeline improvements ready",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "group4",
      name: "QA Team",
      lastMessage: "Automated testing suite updated",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "group5",
      name: "Mobile Team",
      lastMessage: "iOS app submission approved",
      timestamp: new Date(Date.now() - 10800000),
      unreadCount: 2,
      isOnline: false
    }
  ];

  // Personal chat contacts (1-on-1 conversations with team members, project managers, etc.)
  const personalContacts = [
    {
      id: "pm1",
      name: "John Smith (PM)",
      lastMessage: "Sprint planning meeting at 2 PM today",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 2,
      isOnline: true
    },
    {
      id: "dev1",
      name: "Sarah Johnson",
      lastMessage: "Code review completed, looks good!",
      timestamp: new Date(Date.now() - 900000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "admin1",
      name: "Admin Team",
      lastMessage: "New project requirements document shared",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "dev2",
      name: "Mike Chen",
      lastMessage: "Database optimization script is ready",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "dev3",
      name: "Emily Davis",
      lastMessage: "UI components library updated",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 1,
      isOnline: false
    },
    {
      id: "client1",
      name: "Tech Lead - ABC Corp",
      lastMessage: "Integration testing feedback received",
      timestamp: new Date(Date.now() - 14400000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "dev4",
      name: "David Brown",
      lastMessage: "Docker containers are optimized",
      timestamp: new Date(Date.now() - 21600000),
      unreadCount: 3,
      isOnline: true
    },
    {
      id: "qa1",
      name: "Lisa Anderson (QA)",
      lastMessage: "Bug fixes verified and approved",
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0,
      isOnline: false
    }
  ];

  // Get current contacts based on active tab
  const getCurrentContacts = () => {
    switch (activeTab) {
      case 'global':
        return globalContacts;
      case 'groups':
        return groupContacts;
      case 'personal':
        return personalContacts;
      default:
        return personalContacts;
    }
  };

  // Get total unread count for each tab
  const getUnreadCount = (type: 'global' | 'groups' | 'personal') => {
    const contacts = type === 'global' ? globalContacts : 
                    type === 'groups' ? groupContacts : personalContacts;
    return contacts.reduce((total, contact) => total + (contact.unreadCount || 0), 0);
  };

  // Handle message sending
  const handleSendMessage = (message: string, contactId: string) => {
    console.log(`Tech user sending message "${message}" to contact ${contactId}`);
    // Here you would typically:
    // 1. Send message to backend API
    // 2. Update message state
    // 3. Send notifications if needed
    // 4. Update contact's last message
    
    // Example API call structure:
    // await sendMessage({
    //   from: 'tech-user-id',
    //   to: contactId,
    //   message: message,
    //   timestamp: new Date()
    // });
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Tech notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Tech profile clicked');
    // Add profile logic here
  };

  return (
    <TechLayout
      title="Chat"
      subtitle="Communicate with team and project stakeholders"
      userName="Tech Manager"
      notificationCount={8}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="h-full flex flex-col">
        {/* Chat Types Tabs */}
        <div className="mb-4">
          <div className="flex gap-1 bg-black/40 border border-gray/40 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('personal')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'personal'
                  ? 'bg-parrot text-black'
                  : 'text-white/70 hover:text-white hover:bg-gray/20'
              }`}
            >
              Personal
              {getUnreadCount('personal') > 0 && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === 'personal' ? 'bg-black/20 text-black' : 'bg-parrot text-black'
                }`}>
                  {getUnreadCount('personal')}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('groups')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'groups'
                  ? 'bg-parrot text-black'
                  : 'text-white/70 hover:text-white hover:bg-gray/20'
              }`}
            >
              Teams
              {getUnreadCount('groups') > 0 && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === 'groups' ? 'bg-black/20 text-black' : 'bg-parrot text-black'
                }`}>
                  {getUnreadCount('groups')}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('global')}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'global'
                  ? 'bg-parrot text-black'
                  : 'text-white/70 hover:text-white hover:bg-gray/20'
              }`}
            >
              Updates
              {getUnreadCount('global') > 0 && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === 'global' ? 'bg-black/20 text-black' : 'bg-parrot text-black'
                }`}>
                  {getUnreadCount('global')}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Chat Component */}
        <div className="flex-1 min-h-0">
          <Chat
            contacts={getCurrentContacts()}
            currentUserId="tech-user"
            currentUserName="Tech Manager"
            onSendMessage={handleSendMessage}
            className="h-full"
          />
        </div>
      </div>
    </TechLayout>
  );
};

export default TechChat;
