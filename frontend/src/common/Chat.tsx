import React, { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

// Message interface
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'other';
  timestamp: Date;
  senderName?: string;
  avatar?: string;
}

// Chat contact interface
interface ChatContact {
  id: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  timestamp?: Date;
  unreadCount?: number;
  isOnline?: boolean;
}

// Chat component props
interface ChatProps {
  contacts?: ChatContact[];
  currentUserId?: string;
  currentUserName?: string;
  onSendMessage?: (message: string, contactId: string) => void;
  className?: string;
}

// Chat tab type
type ChatTab = 'Groups' | 'Global' | 'Personal';

const Chat: React.FC<ChatProps> = ({
  contacts = [],
  currentUserId = "user1",
  currentUserName = "You",
  onSendMessage,
  className = ""
}) => {
  const [activeTab, setActiveTab] = useState<ChatTab>('Groups');
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(
    contacts.length > 0 ? contacts[0] : null
  );
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hey there! How's the project going?",
      sender: "other",
      timestamp: new Date(Date.now() - 3600000),
      senderName: "ABC Corporation"
    },
    {
      id: "2",
      content: "It's going well! Just finished the frontend components.",
      sender: "user",
      timestamp: new Date(Date.now() - 3000000),
      senderName: currentUserName
    },
    {
      id: "3",
      content: "That's great! Can you share the progress report?",
      sender: "other",
      timestamp: new Date(Date.now() - 1800000),
      senderName: "ABC Corporation"
    },
    {
      id: "4",
      content: "Sure, I'll send it over in a few minutes.",
      sender: "user",
      timestamp: new Date(Date.now() - 900000),
      senderName: currentUserName
    },
    {
      id: "5",
      content: "Perfect! Looking forward to reviewing it.",
      sender: "other",
      timestamp: new Date(Date.now() - 300000),
      senderName: "ABC Corporation"
    }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sample groups for Groups tab
  const defaultGroups: ChatContact[] = [
    {
      id: "group1",
      name: "my projects",
      lastMessage: "New task assigned",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 3,
      isOnline: true
    },
    {
      id: "group2",
      name: "goals",
      lastMessage: "Monthly targets updated",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "group3",
      name: "my upsell",
      lastMessage: "New opportunity available",
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "group4",
      name: "Recurring",
      lastMessage: "Payment processed",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 2,
      isOnline: true
    }
  ];

  // Sample contacts for Global/Personal tabs
  const defaultContacts: ChatContact[] = [
    {
      id: "contact1",
      name: "ABC Corporation",
      lastMessage: "Perfect! Looking forward to reviewing it.",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 2,
      isOnline: true
    },
    {
      id: "contact2",
      name: "John Smith",
      lastMessage: "The client meeting is scheduled for tomorrow",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "contact3",
      name: "XYZ Tech Solutions",
      lastMessage: "Can you review the latest designs?",
      timestamp: new Date(Date.now() - 14400000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "contact4",
      name: "Sarah Johnson",
      lastMessage: "Thanks for the update!",
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "contact5",
      name: "Mike Wilson",
      lastMessage: "Project milestone completed",
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0,
      isOnline: true
    },
    {
      id: "contact6",
      name: "Digital Dynamics LLC",
      lastMessage: "Ready for next phase",
      timestamp: new Date(Date.now() - 172800000),
      unreadCount: 1,
      isOnline: false
    },
    {
      id: "contact7",
      name: "Emily Davis",
      lastMessage: "All tasks completed",
      timestamp: new Date(Date.now() - 259200000),
      unreadCount: 0,
      isOnline: true
    }
  ];

  // Get contacts based on active tab
  const getContactsForTab = () => {
    if (contacts.length > 0) return contacts;
    
    switch (activeTab) {
      case 'Groups':
        return defaultGroups;
      case 'Global':
      case 'Personal':
        return defaultContacts;
      default:
        return defaultContacts;
    }
  };

  const chatContacts = getContactsForTab();

  // Reset selected contact when tab changes
  useEffect(() => {
    const newContacts = getContactsForTab();
    if (newContacts.length > 0) {
      setSelectedContact(newContacts[0]);
    } else {
      setSelectedContact(null);
    }
  }, [activeTab]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending message
  const handleSendMessage = () => {
    if (newMessage.trim() && selectedContact) {
      const message: Message = {
        id: Date.now().toString(),
        content: newMessage.trim(),
        sender: "user",
        timestamp: new Date(),
        senderName: currentUserName
      };

      setMessages(prev => [...prev, message]);
      onSendMessage?.(newMessage.trim(), selectedContact.id);
      setNewMessage("");
    }
  };

  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Get avatar letter from name
  const getAvatarLetter = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className={`flex flex-col h-full bg-linear-to-br from-black/90 via-green/20 to-black/90 border border-green/20 rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl overflow-hidden ${className}`}>
      {/* Top Tabs */}
      <div className="flex bg-black/60 border-b border-green/30">
        <button
          onClick={() => setActiveTab('Groups')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'Groups'
              ? 'text-cream bg-green/20 border-b-2 border-green'
              : 'text-cream/70 hover:text-cream hover:bg-black/40'
          }`}
        >
          groups
        </button>
        <button
          onClick={() => setActiveTab('Global')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'Global'
              ? 'text-cream bg-green/20 border-b-2 border-green'
              : 'text-cream/70 hover:text-cream hover:bg-black/40'
          }`}
        >
          global
        </button>
        <button
          onClick={() => setActiveTab('Personal')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'Personal'
              ? 'text-cream bg-green/20 border-b-2 border-green'
              : 'text-cream/70 hover:text-cream hover:bg-black/40'
          }`}
        >
          personal
        </button>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Contacts Sidebar */}
        <div className="w-64 border-r border-green/20 bg-black/40 flex flex-col">
          {/* Contacts Header */}
          <div className="p-3 border-b border-green/30 bg-black/60">
            <h3 className="text-cream font-medium text-sm">
              {activeTab === 'Groups' ? 'GROUPS' : activeTab === 'Global' ? 'ALL MEMBERS' : 'CONTACTS'}
            </h3>
          </div>

          {/* Contacts List */}
          <div className="flex-1 overflow-y-auto sidebar-thin-border">
            {chatContacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className={`p-3 border-b border-green/10 cursor-pointer hover:bg-green/10 transition-all ${
                  selectedContact?.id === contact.id ? "bg-green/20" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-8 h-8 bg-green/30 rounded-full flex items-center justify-center border border-green/40">
                      <span className="text-cream text-sm font-semibold">
                        {getAvatarLetter(contact.name)}
                      </span>
                    </div>
                    {contact.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green rounded-full border-2 border-black"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-cream text-sm font-medium truncate">{contact.name}</h4>
                      {contact.unreadCount && contact.unreadCount > 0 && (
                        <span className="bg-pink text-cream text-xs px-2 py-0.5 rounded-full ml-2 font-semibold">
                          {contact.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-black/20">
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-green/30 bg-black/40">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green/30 rounded-full flex items-center justify-center border border-green/40">
                    <span className="text-cream text-sm font-semibold">
                      {getAvatarLetter(selectedContact.name)}
                    </span>
                  </div>
                  <h4 className="text-cream text-lg font-medium">{selectedContact.name}</h4>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-md px-4 py-3 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg text-sm ${
                        message.sender === "user"
                          ? "bg-green/30 text-cream ml-12 border border-green/40"
                          : "bg-black/60 text-cream mr-12 border border-cream/20"
                      }`}
                    >
                      <p>{message.content}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-green/30 bg-black/40">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    className="flex-1 bg-black/60 border border-green/30 rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg px-4 py-3 text-cream text-sm placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-green transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="px-4 py-3 bg-green/30 hover:bg-green/40 disabled:opacity-50 text-cream text-sm rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg transition-all flex items-center gap-2 border border-green/40"
                  >
                    <Send size={16} />
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* No Contact Selected */
            <div className="flex-1 flex items-center justify-center bg-black/20">
              <div className="text-center">
                <h3 className="text-cream/70 text-lg mb-2">Select a contact</h3>
                <p className="text-cream/50 text-sm">Choose someone to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;
