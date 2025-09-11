import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Trash2, Share2, ChevronDown, ChevronRight } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';
import { formatDistanceToNow } from '../utils/dateUtils';
import ConfirmationModal from './ConfirmationModal';

const ChatHistory: React.FC = () => {
  const { chats, currentChatId, setCurrentChatId, deleteChat } = useChat();
  const [collapsedChats, setCollapsedChats] = useState<Set<string>>(new Set());
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; chatId: string | null; chatTitle: string }>({
    isOpen: false,
    chatId: null,
    chatTitle: ''
  });

  const toggleChatCollapse = (chatId: string) => {
    setCollapsedChats(prev => {
      const newSet = new Set(prev);
      if (newSet.has(chatId)) {
        newSet.delete(chatId);
      } else {
        newSet.add(chatId);
      }
      return newSet;
    });
  };

  const handleShareChat = (chatId: string) => {
    const chat = chats.find(c => c.id === chatId);
    if (chat) {
      const shareData = {
        title: chat.title,
        messages: chat.messages,
        persona: chat.persona,
      };
      navigator.clipboard.writeText(JSON.stringify(shareData, null, 2))
        .then(() => {
          // Show success feedback
          const button = document.querySelector(`[data-share-id="${chatId}"]`);
          if (button) {
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            setTimeout(() => {
              button.textContent = originalText;
            }, 2000);
          }
        })
        .catch((err) => {
          console.error('Failed to copy chat data:', err);
          alert('Failed to copy chat data to clipboard');
        });
    }
  };

  const handleDeleteChat = (chatId: string) => {
    const chat = chats.find(c => c.id === chatId);
    if (chat) {
      setDeleteModal({
        isOpen: true,
        chatId: chatId,
        chatTitle: chat.title
      });
    }
  };

  const confirmDelete = () => {
    if (deleteModal.chatId) {
      deleteChat(deleteModal.chatId);
    }
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, chatId: null, chatTitle: '' });
  };

  return (
    <>
      <div className="space-y-2">
        {chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400">
            <MessageSquare size={32} className="mb-2" />
            <p className="text-sm">No chats yet</p>
            <p className="text-xs">Start a new conversation</p>
          </div>
        ) : (
          <>
            <h3 className="text-sm font-medium text-gray-400 mb-4">Recent Chats</h3>
            <AnimatePresence>
              {chats.map((chat) => (
                <motion.div
                  key={chat.id}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                  className={`group rounded-lg border transition-all duration-200 ${
                    currentChatId === chat.id
                      ? 'bg-blue-600/20 border-blue-500'
                      : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700 hover:border-gray-500'
                  }`}
                >
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <motion.button
                        onClick={() => setCurrentChatId(chat.id)}
                        className="flex-1 text-left"
                        whileHover={{ x: 2 }}
                      >
                        <h4 className="font-medium text-sm truncate">{chat.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">
                          {formatDistanceToNow(chat.updatedAt)} • {chat.messages.length} messages
                        </p>
                      </motion.button>
                      
                      <button
                        onClick={() => toggleChatCollapse(chat.id)}
                        className="p-1 hover:bg-gray-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {collapsedChats.has(chat.id) ? (
                          <ChevronRight size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {!collapsedChats.has(chat.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="text-xs text-gray-400 mb-3">
                            Persona: {chat.persona}
                          </div>
                          
                          <div className="flex space-x-2">
                            <motion.button
                              onClick={() => handleShareChat(chat.id)}
                              data-share-id={chat.id}
                              className="flex items-center space-x-1 px-2 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs transition-colors"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Share2 size={12} />
                              <span>Share</span>
                            </motion.button>
                            
                            <motion.button
                              onClick={() => handleDeleteChat(chat.id)}
                              className="flex items-center space-x-1 px-2 py-1 bg-red-600 hover:bg-red-500 rounded text-xs transition-colors"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Trash2 size={12} />
                              <span>Delete</span>
                            </motion.button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </>
        )}
      </div>
      
      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Delete Chat"
        message={`Are you sure you want to delete "${deleteModal.chatTitle}"? This action cannot be undone and all messages will be permanently lost.`}
        confirmText="Delete Chat"
        cancelText="Keep Chat"
        type="danger"
      />
    </>
  );
};

export default ChatHistory;