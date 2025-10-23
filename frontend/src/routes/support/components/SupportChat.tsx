import React from "react";
import SupportLayout from "../SupportLayout";
import Chat from "../../../common/Chat";

// Support-specific chat contacts
const supportChatContacts = [
  {
    id: "client1",
    name: "ABC Corp - John Miller",
    lastMessage: "When will the project be completed?",
    timestamp: new Date(Date.now() - 300000), // 5 minutes ago
    unreadCount: 2,
    isOnline: true
  },
  {
    id: "client2", 
    name: "XYZ Ltd - Sarah Wilson",
    lastMessage: "The payment has been processed",
    timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
    unreadCount: 0,
    isOnline: true
  },
  {
    id: "client3",
    name: "Tech Solutions - Mike Davis",
    lastMessage: "Can we schedule a review meeting?",
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    unreadCount: 1,
    isOnline: false
  },
  {
    id: "internal1",
    name: "Project Manager - Emily Chen",
    lastMessage: "Client feedback received for the mobile app",
    timestamp: new Date(Date.now() - 7200000), // 2 hours ago
    unreadCount: 3,
    isOnline: true
  },
  {
    id: "internal2",
    name: "Tech Team - Alex Rodriguez",
    lastMessage: "Database migration completed successfully",
    timestamp: new Date(Date.now() - 10800000), // 3 hours ago
    unreadCount: 0,
    isOnline: true
  },
  {
    id: "internal3",
    name: "Sales Team - Lisa Anderson",
    lastMessage: "New lead requires technical consultation",
    timestamp: new Date(Date.now() - 14400000), // 4 hours ago
    unreadCount: 1,
    isOnline: false
  },
  {
    id: "client4",
    name: "StartupCo - David Brown",
    lastMessage: "Thanks for the quick resolution!",
    timestamp: new Date(Date.now() - 21600000), // 6 hours ago
    unreadCount: 0,
    isOnline: false
  },
  {
    id: "internal4",
    name: "Admin Team - Jennifer White",
    lastMessage: "Monthly support report is ready",
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    unreadCount: 0,
    isOnline: true
  },
  {
    id: "client5",
    name: "Enterprise Corp - Robert Johnson",
    lastMessage: "Need assistance with API integration",
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    unreadCount: 2,
    isOnline: true
  },
  {
    id: "internal5",
    name: "QA Team - Maria Garcia",
    lastMessage: "Bug fixes have been deployed",
    timestamp: new Date(Date.now() - 259200000), // 3 days ago
    unreadCount: 0,
    isOnline: false
  }
];

const SupportChat: React.FC = () => {
  // Handle message sending
  const handleSendMessage = (message: string, contactId: string) => {
    console.log(`Sending message to ${contactId}: ${message}`);
    // Here you would typically send the message to your backend
    // For now, we'll just log it
  };

  // Handle header actions
  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  return (
    <SupportLayout
      title="Support Chat"
      subtitle="Communicate with clients and team members"
      userName="Support Manager"
      notificationCount={5}
      onNotificationClick={handleNotificationClick}
      onProfileClick={handleProfileClick}
    >
      <div className="h-full">
        {/* Use Common Chat Component Directly */}
        <Chat
          contacts={supportChatContacts}
          currentUserId="support-manager"
          currentUserName="Support Manager"
          onSendMessage={handleSendMessage}
          className="h-full"
        />
      </div>
    </SupportLayout>
  );
};

export default SupportChat;
