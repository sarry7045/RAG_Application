import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import { ChatProvider } from './contexts/ChatContext';
import { FileProvider } from './contexts/FileContext';

function App() {
  return (
    <ChatProvider>
      <FileProvider>
        <div className="h-screen w-full bg-gray-900 text-white overflow-hidden">
          <motion.div 
            className="flex h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Sidebar />
            <ChatInterface />
          </motion.div>
        </div>
      </FileProvider>
    </ChatProvider>
  );
}

export default App;