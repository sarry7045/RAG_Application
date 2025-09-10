import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Message } from '../contexts/ChatContext';
import { formatTime } from '../utils/dateUtils';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-600' : 'bg-gray-700'
      }`}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      
      <div className={`flex-1 max-w-[70%] ${isUser ? 'flex justify-end' : ''}`}>
        <motion.div
          className={`group relative p-4 rounded-lg ${
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-100'
          }`}
          whileHover={{ scale: 1.02 }}
          layout
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-600/30">
            <span className="text-xs opacity-60">{formatTime(message.timestamp)}</span>
            
            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.button
                onClick={copyToClipboard}
                className="p-1 hover:bg-gray-600/50 rounded transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Copy size={14} />
              </motion.button>
              
              {!isUser && (
                <>
                  <motion.button
                    className="p-1 hover:bg-gray-600/50 rounded transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ThumbsUp size={14} />
                  </motion.button>
                  
                  <motion.button
                    className="p-1 hover:bg-gray-600/50 rounded transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ThumbsDown size={14} />
                  </motion.button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;