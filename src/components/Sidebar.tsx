import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Settings, 
  FileText, 
  User, 
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Share2
} from 'lucide-react';
import ChatHistory from './ChatHistory';
import PersonaSelector from './PersonaSelector';
import FileManager from './FileManager';
import SettingsPanel from './SettingsPanel';
import FileSelectionModal from './FileSelectionModal';
import { useChat } from '../contexts/ChatContext';

type TabType = 'chats' | 'personas' | 'files' | 'settings';

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('chats');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showFileSelectionModal, setShowFileSelectionModal] = useState(false);
  const { addChat, setCurrentChatId, currentPersona } = useChat();

  const tabs = [
    { id: 'chats' as TabType, icon: MessageSquare, label: 'Chats' },
    { id: 'personas' as TabType, icon: User, label: 'Personas' },
    { id: 'files' as TabType, icon: FileText, label: 'Files' },
    // { id: 'settings' as TabType, icon: Settings, label: 'Settings' },
  ];

  const handleNewChat = () => {
    setShowFileSelectionModal(true);
  };

  const handleStartChatWithFiles = (selectedFileIds: string[]) => {
    const chatId = addChat({
      title: 'New Chat',
      messages: [],
      persona: currentPersona,
      selectedFileIds,
    });
    setCurrentChatId(chatId);
  };

  const sidebarVariants = {
    expanded: { width: '320px' },
    collapsed: { width: '60px' },
  };

  const contentVariants = {
    expanded: { opacity: 1, x: 0 },
    collapsed: { opacity: 0, x: -20 },
  };

  return (
    <motion.div
      className="bg-gray-800 border-r border-gray-700 flex flex-col relative"
      variants={sidebarVariants}
      animate={isCollapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              variants={contentVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-2"
            >
              <motion.h1 
                className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                RAG Chat
              </motion.h1>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </motion.button>
      </div>

      {/* Tab Navigation */}
      <div className="p-2">
        <div className="flex flex-col space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={20} />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      variants={contentVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      transition={{ duration: 0.2 }}
                      className="font-medium"
                    >
                      {tab.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* New Chat Button */}
      {activeTab === 'chats' && (
        <div className="p-2">
          <motion.button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-medium transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus size={20} />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  variants={contentVariants}
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  transition={{ duration: 0.2 }}
                >
                  New Chat
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      )}

      {/* Files Tab Redirect Button */}
      {activeTab === 'files' && (
        <div className="p-2">
          {/* <motion.button
            onClick={() => setActiveTab('files')}
            className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 rounded-lg font-medium transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus size={20} />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  variants={contentVariants}
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  transition={{ duration: 0.2 }}
                >
                  Add Files Below
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button> */}
        </div>
      )}

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              key={activeTab}
              variants={contentVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              transition={{ duration: 0.3 }}
              className="h-full p-2 overflow-y-auto scrollbar-hide"
            >
              {activeTab === 'chats' && <ChatHistory />}
              {activeTab === 'personas' && <PersonaSelector />}
              {activeTab === 'files' && <FileManager />}
              {activeTab === 'settings' && <SettingsPanel />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* File Selection Modal */}
      <FileSelectionModal
        isOpen={showFileSelectionModal}
        onClose={() => setShowFileSelectionModal(false)}
        onStartChat={handleStartChatWithFiles}
      />
    </motion.div>
  );
};

export default Sidebar;