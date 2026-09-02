import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send } from 'lucide-react';

interface EnlAssistantPageProps {
  onNavigate: (item: string) => void;
}

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface Conversation {
  id: number;
  title: string;
  snippet: string;
  updated: string;
  unread: number;
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: 'Hi Bongani 👋 Here are your latest updates.',
    isUser: false,
    timestamp: new Date('2025-12-12T09:05:00'),
  },
  {
    id: 2,
    text: 'Show me my recent transfers.',
    isUser: true,
    timestamp: new Date('2025-12-12T09:06:00'),
  },
  {
    id: 3,
    text: 'You received R2,500 from Nthabeleng Likotsi and paid R850 to Kamogelo Dlamini.',
    isUser: false,
    timestamp: new Date('2025-12-12T09:06:15'),
  },
  {
    id: 4,
    text: 'Any alerts I should know about?',
    isUser: true,
    timestamp: new Date('2025-12-12T09:07:00'),
  },
  {
    id: 5,
    text: 'All clear. Your card purchase of R320.50 at Trendmart was successful.',
    isUser: false,
    timestamp: new Date('2025-12-12T09:07:10'),
  },
];

const initialConversations: Conversation[] = [
  { id: 1, title: 'Latest updates', snippet: 'Your balance is healthy and recent transfers are complete.', updated: '09:12', unread: 2 },
  { id: 2, title: 'Savings plan', snippet: 'Review your progress toward the holiday goal.', updated: '08:37', unread: 0 },
  { id: 3, title: 'Subscription alerts', snippet: 'A new recurring payment was detected.', updated: '07:14', unread: 0 },
];

export function EnlAssistantPage({ onNavigate }: EnlAssistantPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>(() => initialConversations);
  const [messagesByConversation, setMessagesByConversation] = useState<Record<number, Message[]>>(() => ({ 1: initialMessages }));
  const [selectedConversationId, setSelectedConversationId] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentMessages = messagesByConversation[selectedConversationId] ?? [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const updateConversationMeta = (id: number, snippet: string) => {
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === id
          ? {
              ...conversation,
              snippet,
              updated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              unread: 0,
            }
          : conversation,
      ),
    );
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const messageTime = new Date();
    const userMessage: Message = {
      id: messageTime.getTime(),
      text: inputValue,
      isUser: true,
      timestamp: messageTime,
    };

    setMessagesByConversation((prev) => {
      const current = prev[selectedConversationId] ?? [];
      return {
        ...prev,
        [selectedConversationId]: [...current, userMessage],
      };
    });

    updateConversationMeta(selectedConversationId, inputValue);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse1: Message = {
        id: Date.now() + 1,
        text: 'Thanks for your message. I am checking your account details...',
        isUser: false,
        timestamp: new Date(),
      };
      setMessagesByConversation((prev) => {
        const current = prev[selectedConversationId] ?? [];
        return {
          ...prev,
          [selectedConversationId]: [...current, botResponse1],
        };
      });

      setTimeout(() => {
        const botResponse2: Message = {
          id: Date.now() + 2,
          text: 'I found this for you: your latest transfer to Kamogelo Dlamini was successful, and your Nala balance is looking strong.',
          isUser: false,
          timestamp: new Date(),
        };
        setMessagesByConversation((prev) => {
          const current = prev[selectedConversationId] ?? [];
          return {
            ...prev,
            [selectedConversationId]: [...current, botResponse2],
          };
        });
        updateConversationMeta(selectedConversationId, botResponse2.text);
        setIsTyping(false);
      }, 1600);
    }, 1200);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleSelectConversation = (id: number) => {
    setSelectedConversationId(id);
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === id ? { ...conversation, unread: 0 } : conversation,
      ),
    );
  };

  const handleCreateConversation = () => {
    const id = Date.now();
    const now = new Date();
    const newConversation: Conversation = {
      id,
      title: 'New conversation',
      snippet: 'Ask eNL anything about your accounts.',
      updated: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: 0,
    };

    setConversations((prev) => [newConversation, ...prev]);
    setMessagesByConversation((prev) => ({
      ...prev,
      [id]: [
        {
          id: id + 1,
          text: 'Hi Bongani 👋 What would you like to ask eNL today?',
          isUser: false,
          timestamp: now,
        },
      ],
    }));
    setSelectedConversationId(id);
    setInputValue('');
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-[#F8F9FA]">
      {/* Conversation list */}
      <div className="hidden md:flex md:w-80 flex-col border-r border-border bg-white">
        <div className="px-4 py-5 border-b border-border">
          <h2 className="text-lg font-semibold text-[#363636]">Chats</h2>
          <p className="text-xs text-[#8B8B8B] mt-1">Recent conversations with eNL Assistant</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <button
              key={chat.id}
              onClick={() => handleSelectConversation(chat.id)}
              className={`w-full text-left px-4 py-4 border-b border-border transition-colors ${
                selectedConversationId === chat.id ? 'bg-[#F4EBFC]' : 'hover:bg-[#F0EAF4]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#363636]">{chat.title}</span>
                <span className="text-[11px] text-[#8B8B8B]">{chat.updated}</span>
              </div>
              <p className="text-xs text-[#6B7280] mt-2">{chat.snippet}</p>
              {chat.unread > 0 && (
                <span className="inline-flex items-center justify-center mt-3 px-2 py-1 rounded-full bg-[#662E91] text-[10px] text-white font-semibold">
                  {chat.unread} new
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="bg-white border-b border-border px-4 md:px-8 py-4 sticky top-0 z-10 flex items-center justify-between gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="p-2 hover:bg-[#F0EAF4] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#662E91]" />
            </button>
            <div>
              <h1 className="text-xl md:text-2xl font-semibold text-[#363636]">
                eNL <span className="text-[#662E91]">Assistant</span>
              </h1>
              <p className="text-sm text-[#8B8B8B] font-light mt-1">Chat with eNL about your banking activity</p>
            </div>
          </div>
          <button onClick={handleCreateConversation} className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#662E91] text-white rounded-2xl text-sm font-semibold hover:bg-[#7d3aaa] transition-colors">
            New conversation
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex flex-col flex-1 min-h-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 min-h-0">
          <div className="text-center text-[11px] uppercase tracking-[0.18em] text-[#8B8B8B]">
            Today
          </div>
          {currentMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-lg px-4 py-3 rounded-[28px] shadow-sm ${
                  message.isUser
                    ? 'bg-[#662E91] text-white rounded-br-[8px] rounded-tl-[28px] rounded-tr-[28px] rounded-bl-[28px]'
                    : 'bg-white text-[#363636] border border-[#E5E7EB] rounded-bl-[8px] rounded-tr-[28px] rounded-tl-[28px] rounded-br-[28px]'
                }`}
              >
                <p className="text-sm leading-6 font-light">{message.text}</p>
                <p className={`text-xs mt-2 ${
                  message.isUser ? 'text-white/70' : 'text-[#8B8B8B]'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#E5E7EB] px-4 py-3 rounded-[28px] shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#662E91] rounded-full animate-pulse"></span>
                  <span className="w-2 h-2 bg-[#662E91] rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-[#662E91] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border p-4 bg-white flex-shrink-0">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-[#D1D5DB] rounded-2xl text-sm font-light text-[#363636] focus:border-[#662E91] focus:ring-2 focus:ring-[#E5D9F2] outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className="px-4 py-3 bg-[#662E91] text-white rounded-2xl hover:bg-[#7d3aaa] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
  </div>
    </div>
  );
}