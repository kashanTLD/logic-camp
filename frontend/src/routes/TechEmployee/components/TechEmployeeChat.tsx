import React from 'react';
import TechEmployeeLayout from '../TechEmployeeLayout';
import Chat from '../../../common/Chat';

const TechEmployeeChat: React.FC = () => {
  // Mock contacts for tech employee
  const mockContacts = [
    {
      id: '1',
      name: 'Project Manager',
      lastMessage: 'Sprint planning meeting at 3 PM',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      unreadCount: 2,
      isOnline: true
    },
    {
      id: '2', 
      name: 'Team Lead',
      lastMessage: 'Code review completed',
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      unreadCount: 0,
      isOnline: true
    },
    {
      id: '3',
      name: 'QA Team',
      lastMessage: 'Bug fixes needed for login module',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      unreadCount: 1,
      isOnline: false
    },
    {
      id: '4',
      name: 'Client - ABC Corp',
      lastMessage: 'Integration testing feedback',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      unreadCount: 0,
      isOnline: true
    },
    {
      id: '5',
      name: 'DevOps Team',
      lastMessage: 'Deployment scheduled for tonight',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      unreadCount: 3,
      isOnline: false
    }
  ];

  const handleSendMessage = (contactId: string, message: string) => {
    console.log(`Sending message to ${contactId}: ${message}`);
    // Here you would integrate with your messaging API
  };

  return (
    <TechEmployeeLayout title="Tech Employee Chat" subtitle="Team Communication">
      <div className="h-full">
        <Chat 
          contacts={mockContacts}
          onSendMessage={handleSendMessage}
        />
      </div>
    </TechEmployeeLayout>
  );
};

export default TechEmployeeChat;
