import React, { useState } from "react";
import AdminLayout from "../AdminLayout";
import Chat from "../../../common/Chat";

const AdminChat: React.FC = () => {
  // Chat type state
  const [activeTab, setActiveTab] = useState<'global' | 'groups' | 'personal'>('personal');

  // Global chat contacts (company-wide announcements, etc.)
  const globalContacts = [
    {
      id: "global1",
      name: "Company Announcements",
      lastMessage: "New project guidelines have been updated",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 5,
      isOnline: true
    },
    {
      id: "global2",
      name: "General Discussion",
      lastMessage: "Great work everyone on the recent deliveries!",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 12,
      isOnline: true
    },
    {
      id: "global3",
      name: "Tech Updates",
      lastMessage: "New development tools are now available",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 3,
      isOnline: true
    }
  ];

  // Group chat contacts (project teams, departments, etc.)
  const groupContacts = [
    {
      id: "group1",
      name: "E-commerce Team",
      lastMessage: "Sprint planning meeting tomorrow at 10 AM",
      timestamp: new Date(Date.now() - 900000),
      unreadCount: 8,
      isOnline: true
    },
    {
      id: "group2",
      name: "Design Team",
      lastMessage: "New mockups are ready for review",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 4,
      isOnline: true
    },
    {
      id: "group3",
      name: "Marketing Team",
      lastMessage: "Campaign results look promising",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 2,
      isOnline: true
    },
    {
      id: "group4",
      name: "Support Team",
      lastMessage: "Client satisfaction scores improved",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 0,
      isOnline: true
    }
  ];

  // Personal chat contacts (1-on-1 conversations)
  const personalContacts = [
    {
      id: "client1",
      name: "ABC Corporation",
      lastMessage: "When can we expect the project delivery?",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 3,
      isOnline: true
    },
    {
      id: "employee1",
      name: "John Smith",
      lastMessage: "Project status update completed",
      timestamp: new Date(Date.now() - 900000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "client2",
      name: "XYZ Tech Solutions",
      lastMessage: "The requirements document looks good",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 1,
      isOnline: false
    },
    {
      id: "employee2",
      name: "Sarah Johnson",
      lastMessage: "Client meeting scheduled for tomorrow",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "employee3",
      name: "Mike Wilson",
      lastMessage: "Code review completed, ready for deployment",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 2,
      isOnline: false
    },
    {
      id: "client3",
      name: "Digital Dynamics LLC",
      lastMessage: "Thank you for the excellent service!",
      timestamp: new Date(Date.now() - 14400000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "employee4",
      name: "Emily Davis",
      lastMessage: "New mockups are ready for review",
      timestamp: new Date(Date.now() - 21600000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "client4",
      name: "CloudFirst Enterprises",
      lastMessage: "Infrastructure setup looks perfect",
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
    console.log(`Admin sending message "${message}" to contact ${contactId}`);
    // Here you would typically:
    // 1. Send message to backend API
    // 2. Update message state
    // 3. Send notifications if needed
    // 4. Update contact's last message
    
    // Example API call structure:
    // await sendMessage({
    //   from: 'admin-user-id',
    //   to: contactId,
    //   message: message,
    //   timestamp: new Date()
    // });
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Admin notifications clicked');
    // Add notification logic here
  };

  const handleProfileClick = () => {
    console.log('Admin profile clicked');
    // Add profile logic here
  };

  return (
    <AdminLayout
      title="Chat"
      subtitle="Communicate with team members"
      userName="Admin User"
      notificationCount={5}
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
              Groups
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
              Global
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
            currentUserId="admin-user"
            currentUserName="Admin"
            onSendMessage={handleSendMessage}
            className="h-full"
          />
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminChat;
