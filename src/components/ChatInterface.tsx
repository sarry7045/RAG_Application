import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader, Mic, MicOff, Paperclip, Edit3, MessageSquare } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';
import { useFiles } from '../contexts/FileContext';
import MessageBubble from './MessageBubble';
import TypingSuggestions from './TypingSuggestions';
import FileSelectionModal from './FileSelectionModal';

const ChatInterface: React.FC = () => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showEditFilesModal, setShowEditFilesModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const { getCurrentChat, addMessage, currentChatId, currentPersona, getCurrentChatFiles, updateChat } = useChat();
  const { files } = useFiles();
  
  const currentChat = getCurrentChat();
  const currentChatFileIds = getCurrentChatFiles();
  const selectedFiles = files.filter(file => currentChatFileIds.includes(file.id));
  
  const getPersonaBackground = () => {
    switch (currentPersona) {
      case 'Professional Advisor':
        return 'bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900';
      case 'Educational Tutor':
        return 'bg-gradient-to-br from-gray-900 via-green-900/20 to-gray-900';
      case 'Code Assistant':
        return 'bg-gradient-to-br from-gray-900 via-orange-900/20 to-gray-900';
      case 'Creative Writer':
        return 'bg-gradient-to-br from-gray-900 via-pink-900/20 to-gray-900';
      default:
        return 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900';
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentChat?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !currentChatId) return;
    
    const userMessage = message;
    setMessage('');
    setIsLoading(true);
    
    // Add user message
    addMessage(currentChatId, {
      content: userMessage,
      role: 'user',
    });
    
    // Simulate AI response (in a real app, this would be an API call)
    setTimeout(() => {
      const responses = [
        `As your ${currentPersona}, I understand you're asking about: "${userMessage}". Let me help you with that.`,
        `That's an interesting question! Based on the context ${selectedFiles?.length > 0 ? `and the ${selectedFiles?.length} selected files (${selectedFiles?.map(f => f.name).join(', ')})` : ''}, here's my response...`,
        `I'd be happy to help you with that. Here's my perspective as ${currentPersona}...`,
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      addMessage(currentChatId, {
        content: randomResponse,
        role: 'assistant',
      });
      
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Implement voice recording functionality
  };

  const handleEditFiles = (selectedFileIds: string[]) => {
    if (currentChatId) {
      updateChat(currentChatId, { selectedFileIds });
    }
  };

  if (!currentChatId) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-900 relative overflow-hidden">
        {/* Animated Background Gradient */}
        <motion.div
          className="absolute inset-0 opacity-30" 
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 20% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 60% 80%, #06b6d4 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center z-10"
        >
          <motion.div
            className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-6 flex items-center justify-center"
            animate={{ 
              boxShadow: [
                '0 0 0 0 rgba(59, 130, 246, 0.5)',
                '0 0 0 20px rgba(59, 130, 246, 0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Send size={32} className="text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to RAG Chat</h2>
          <p className="text-gray-400 mb-6">Start a new conversation to begin chatting</p>
          <div className="text-sm text-gray-500">
            Current Persona: <span className="text-blue-400 font-medium">{currentPersona}</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-900">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-700 bg-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white">{currentChat?.title}</h2>
            <p className="text-sm text-gray-400">
              {currentPersona} {selectedFiles.length > 0 && `• ${selectedFiles.length} files selected`}
            </p>
          </div>
          {selectedFiles.length > 0 && (
            <div className="flex items-center space-x-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center space-x-2 px-3 py-1 bg-blue-600/20 border border-blue-500 rounded-full max-w-xs"
                title={`Selected files: ${selectedFiles.map(f => f.name).join(', ')}`}
              >
                <Paperclip 
                  size={16} 
                  className="text-blue-400" 
                  title={`${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''} attached: ${selectedFiles.map(f => f.name).join(', ')}`}
                />
                <span className="text-sm text-blue-300 truncate">
                  {selectedFiles.length === 1 
                    ? selectedFiles[0].name 
                    : `${selectedFiles.length} files`
                  }
                </span>
              </motion.div>
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={() => setShowEditFilesModal(true)}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                title="Edit selected files"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit3 size={16} className="text-gray-300 hover:text-white" />
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-4">
        {/* Welcome Message for New Chat */}
        {currentChat?.messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full min-h-[400px] relative"
          >
            {/* Animated Background Gradient */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-20"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 20% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 60% 80%, #06b6d4 0%, transparent 50%)',
                  'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8b5cf6 0%, transparent 50%), radial-gradient(circle at 40% 80%, #06b6d4 0%, transparent 50%)'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Welcome Content */}
            <motion.div
              className="text-center z-10 max-w-md"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-6 flex items-center justify-center"
                animate={{ 
                  boxShadow: [
                    '0 0 0 0 rgba(59, 130, 246, 0.4)',
                    '0 0 0 20px rgba(59, 130, 246, 0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MessageSquare size={28} className="text-white" />
              </motion.div>
              
              <motion.h2 
                className="text-2xl font-bold text-white mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Ready to Chat!
              </motion.h2>
              
              <motion.p 
                className="text-gray-300 mb-4 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Your conversation with <span className="text-blue-400 font-medium">{currentPersona}</span> is ready to begin.
                {selectedFiles.length > 0 && (
                  <span className="block mt-2 text-sm text-gray-400">
                    📎 {selectedFiles.length} file{selectedFiles.length > 1 ? 's' : ''} attached and ready for analysis
                  </span>
                )}
              </motion.p>
              
              <motion.div
                className="text-sm text-gray-500 space-y-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <p>💡 Ask questions about your files</p>
                <p>🔍 Request analysis or summaries</p>
                <p>💬 Start any conversation you'd like</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
        
        <AnimatePresence>
          {currentChat?.messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-gray-400"
          >
            <Loader size={16} className="animate-spin" />
            <span className="text-sm">{currentPersona} is typing...</span>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-700 bg-gray-800/90 backdrop-blur-sm">
        <TypingSuggestions input={message} onSuggestionClick={setMessage} />
        
        <div className="flex items-end space-x-4">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={`Message ${currentPersona}...`}
              className="w-full p-3 pr-12 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500 transition-colors"
              rows={1}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
            
            {/* <motion.button
              onClick={toggleRecording}
              className={`absolute right-3 top-3 p-1 rounded transition-colors ${
                isRecording ? 'text-red-400 hover:text-red-300' : 'text-gray-400 hover:text-gray-300'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </motion.button> */}
          </div>
          
          <motion.button
            onClick={handleSendMessage}
            disabled={!message.trim() || isLoading}
            className={`p-3 rounded-lg font-medium transition-all ${
              message.trim() && !isLoading
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
            whileHover={message.trim() && !isLoading ? { scale: 1.05 } : {}}
            whileTap={message.trim() && !isLoading ? { scale: 0.95 } : {}}
            style={{marginBottom:"10px"}}
          >
            {isLoading ? <Loader size={20} className="animate-spin" /> : <Send size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Edit Files Modal */}
      <FileSelectionModal
        isOpen={showEditFilesModal}
        onClose={() => setShowEditFilesModal(false)}
        onStartChat={handleEditFiles}
        initialSelectedFiles={currentChatFileIds}
        isEditMode={true}
      />
    </div>
  );
};

export default ChatInterface;