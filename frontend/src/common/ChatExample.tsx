import React from "react";
import Chat from "./Chat";

// Example of how to use the Chat component
const ChatExample: React.FC = () => {
  // Example contacts data
  const contacts = [
    {
      id: "1",
      name: "John Smith",
      lastMessage: "Hey, how's the project going?",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 2,
      isOnline: true
    },
    {
      id: "2", 
      name: "Sarah Johnson",
      lastMessage: "The client meeting is scheduled for tomorrow",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "3",
      name: "Mike Wilson", 
      lastMessage: "Can you review the latest designs?",
      timestamp: new Date(Date.now() - 14400000),
      unreadCount: 1,
      isOnline: true
    }
  ];

  // Handle message sending
  const handleSendMessage = (message: string, contactId: string) => {
    console.log(`Sending message "${message}" to contact ${contactId}`);
    // Here you would typically send the message to your backend
    // or update your state management system
  };

  return (
    <div className="h-screen bg-linear-to-br from-black via-gray to-black p-8">
      <div className="h-full max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-parrot mb-6">Chat Component Example</h1>
        
        <Chat
          contacts={contacts}
          currentUserId="current-user"
          currentUserName="You"
          onSendMessage={handleSendMessage}
          className="h-[calc(100vh-200px)]"
        />
      </div>
    </div>
  );
};

export default ChatExample;
