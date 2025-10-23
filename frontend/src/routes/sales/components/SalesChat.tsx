import React from 'react';
import SalesLayout from '../SalesLayout';
import Chat from '../../../common/Chat';

// Sales-specific chat contacts
const salesChatContacts = [
  // Client Contacts
  {
    id: "client1",
    name: "ABC Corporation",
    lastMessage: "Interested in web development package",
    timestamp: new Date(Date.now() - 300000),
    unreadCount: 2,
    isOnline: true
  },
  {
    id: "client2", 
    name: "XYZ Tech Solutions",
    lastMessage: "Can we schedule a demo call?",
    timestamp: new Date(Date.now() - 1800000),
    unreadCount: 1,
    isOnline: true
  },
  {
    id: "client3",
    name: "StartupCo Inc",
    lastMessage: "Thanks for the proposal",
    timestamp: new Date(Date.now() - 3600000),
    unreadCount: 0,
    isOnline: false
  },
  {
    id: "client4",
    name: "Enterprise Solutions",
    lastMessage: "Ready to move forward with the project",
    timestamp: new Date(Date.now() - 7200000),
    unreadCount: 3,
    isOnline: true
  },
  {
    id: "client5",
    name: "Digital Marketing Co",
    lastMessage: "Need pricing for mobile app development",
    timestamp: new Date(Date.now() - 14400000),
    unreadCount: 0,
    isOnline: false
  },
  
  // Internal Team Contacts
  {
    id: "internal1",
    name: "Sales Manager",
    lastMessage: "Monthly targets updated",
    timestamp: new Date(Date.now() - 900000),
    unreadCount: 1,
    isOnline: true
  },
  {
    id: "internal2",
    name: "Tech Team Lead",
    lastMessage: "Project feasibility confirmed",
    timestamp: new Date(Date.now() - 5400000),
    unreadCount: 0,
    isOnline: true
  },
  {
    id: "internal3",
    name: "Support Team",
    lastMessage: "Client onboarding completed",
    timestamp: new Date(Date.now() - 10800000),
    unreadCount: 2,
    isOnline: false
  },
  {
    id: "internal4",
    name: "Admin Team",
    lastMessage: "Contract templates updated",
    timestamp: new Date(Date.now() - 21600000),
    unreadCount: 0,
    isOnline: true
  },
  {
    id: "internal5",
    name: "Marketing Team",
    lastMessage: "New lead generation campaign",
    timestamp: new Date(Date.now() - 28800000),
    unreadCount: 1,
    isOnline: false
  }
];

const SalesChat: React.FC = () => {
  const handleSendMessage = (message: string, contactId: string) => {
    console.log(`Sending message to ${contactId}:`, message);
    // Here you would integrate with your backend API
    // Example: await sendMessage({ message, contactId, senderId: currentUser.id });
  };

  return (
    <SalesLayout 
      title="Sales Chat"
      subtitle="Communicate with clients and team members"
    >
      {/* Chat Interface - Full Height */}
      <div className="bg-black/40 border border-gray/40 rounded-2xl backdrop-blur-md overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
        <Chat
          contacts={salesChatContacts}
          currentUserId="sales1"
          currentUserName="Sales Agent"
          onSendMessage={handleSendMessage}
          className="h-full"
        />
      </div>
    </SalesLayout>
  );
};

export default SalesChat;
