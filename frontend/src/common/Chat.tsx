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

const Chat: React.FC<ChatProps> = ({
  contacts = [],
  currentUserId = "user1",
  currentUserName = "You",
  onSendMessage,
  className = ""
}) => {
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(
    contacts.length > 0 ? contacts[0] : null
  );
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hey there! How's the project going?",
      sender: "other",
      timestamp: new Date(Date.now() - 3600000),
      senderName: "John Smith"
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
      senderName: "John Smith"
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
      senderName: "John Smith"
    }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sample contacts if none provided
  const defaultContacts: ChatContact[] = [
    {
      id: "contact1",
      name: "John Smith",
      lastMessage: "Perfect! Looking forward to reviewing it.",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 2,
      isOnline: true
    },
    {
      id: "contact2",
      name: "Sarah Johnson",
      lastMessage: "The client meeting is scheduled for tomorrow",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 0,
      isOnline: false
    },
    {
      id: "contact3",
      name: "Mike Wilson",
      lastMessage: "Can you review the latest designs?",
      timestamp: new Date(Date.now() - 14400000),
      unreadCount: 1,
      isOnline: true
    },
    {
      id: "contact4",
      name: "Emily Davis",
      lastMessage: "Thanks for the update!",
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0,
      isOnline: false
    }
  ];

  const chatContacts = contacts.length > 0 ? contacts : defaultContacts;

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


  return (
    <div className={`flex h-full bg-black/60 border border-gray/30 rounded-lg overflow-hidden ${className}`}>
      {/* Sidebar - Contacts List */}
      <div className="w-64 border-r border-gray/40 flex flex-col bg-black/40">
        {/* Header */}
        <div className="p-3 border-b border-gray/40">
          <h3 className="text-sm font-medium text-white/90 uppercase tracking-wide">Contacts</h3>
        </div>

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto chat-scrollbar">
          {chatContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact)}
              className={`p-3 border-b border-gray/30 cursor-pointer transition-all hover:bg-gray/20 ${
                selectedContact?.id === contact.id ? "bg-gray/30" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                {/* Simple Avatar */}
                <div className="w-8 h-8 bg-gray/40 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-medium">
                    {contact.name.charAt(0).toUpperCase()}
                  </span>
                </div>

                {/* Contact Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-sm truncate">{contact.name}</h4>
                  {contact.unreadCount && contact.unreadCount > 0 && (
                    <span className="bg-white/20 text-white text-xs rounded px-1">
                      {contact.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-3 border-b border-gray/40 bg-black/40">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray/40 rounded flex items-center justify-center">
                  <span className="text-white text-xs">
                    {selectedContact.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h4 className="text-white text-sm font-medium">{selectedContact.name}</h4>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 chat-scrollbar">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === "user"
                        ? "bg-white/20 text-white ml-8"
                        : "bg-gray/40 text-white mr-8"
                    }`}
                  >
                    <p>{message.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-3 border-t border-gray/40 bg-black/40">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message..."
                  className="flex-1 bg-gray/30 border border-gray/40 rounded px-3 py-2 text-white text-sm placeholder-white/50 focus:outline-none focus:border-white/40"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="px-3 py-2 bg-gray/40 hover:bg-gray/50 disabled:opacity-50 text-white text-sm rounded transition-all flex items-center gap-1"
                >
                  <Send size={14} />
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          /* No Contact Selected */
          <div className="flex-1 flex items-center justify-center bg-black/20">
            <div className="text-center">
              <h3 className="text-white/70 text-sm mb-2">Select a contact</h3>
              <p className="text-white/50 text-xs">Choose someone to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
