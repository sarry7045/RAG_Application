import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  persona: string;
  selectedFileIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface ChatContextType {
  chats: Chat[];
  currentChatId: string | null;
  currentPersona: string;
  addChat: (chat: Omit<Chat, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateChat: (chatId: string, updates: Partial<Chat>) => void;
  deleteChat: (chatId: string) => void;
  setCurrentChatId: (chatId: string | null) => void;
  setCurrentPersona: (persona: string) => void;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  getCurrentChat: () => Chat | null;
  getCurrentChatFiles: () => string[];
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [currentPersona, setCurrentPersona] = useState('General Assistant');

  const addChat = (chatData: Omit<Chat, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newChat: Chat = {
      ...chatData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setChats(prev => [newChat, ...prev]);
    return newChat.id;
  };

  const updateChat = (chatId: string, updates: Partial<Chat>) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, ...updates, updatedAt: new Date() }
        : chat
    ));
  };

  const deleteChat = (chatId: string) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    if (currentChatId === chatId) {
      setCurrentChatId(null);
    }
  };

  const addMessage = (chatId: string, messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...messageData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { 
            ...chat, 
            messages: [...chat.messages, newMessage],
            updatedAt: new Date()
          }
        : chat
    ));
  };

  const getCurrentChat = () => {
    return chats.find(chat => chat.id === currentChatId) || null;
  };

  const getCurrentChatFiles = () => {
    const currentChat = getCurrentChat();
    return currentChat?.selectedFileIds || [];
  };

  return (
    <ChatContext.Provider value={{
      chats,
      currentChatId,
      currentPersona,
      addChat,
      updateChat,
      deleteChat,
      setCurrentChatId,
      setCurrentPersona,
      addMessage,
      getCurrentChat,
      getCurrentChatFiles,
    }}>
      {children}
    </ChatContext.Provider>
  );
};