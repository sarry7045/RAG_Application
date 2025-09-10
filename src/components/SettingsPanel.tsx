import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Moon, Sun, Zap, Shield, Bell, Download } from 'lucide-react';

const SettingsPanel: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [streamResponse, setStreamResponse] = useState(true);

  const settings = [
    {
      id: 'theme',
      icon: darkMode ? Moon : Sun,
      title: 'Dark Mode',
      description: 'Toggle between light and dark themes',
      value: darkMode,
      onChange: setDarkMode,
    },
    {
      id: 'notifications',
      icon: Bell,
      title: 'Notifications',
      description: 'Enable desktop notifications',
      value: notifications,
      onChange: setNotifications,
    },
    {
      id: 'autosave',
      icon: Shield,
      title: 'Auto Save',
      description: 'Automatically save chat conversations',
      value: autoSave,
      onChange: setAutoSave,
    },
    {
      id: 'streaming',
      icon: Zap,
      title: 'Stream Responses',
      description: 'Show responses as they are generated',
      value: streamResponse,
      onChange: setStreamResponse,
    },
  ];

  const exportChats = () => {
    // Implement chat export functionality
    console.log('Exporting chats...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Settings size={20} className="text-gray-400" />
        <h3 className="text-sm font-medium text-gray-400">Settings</h3>
      </div>

      {/* General Settings */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-white">General</h4>
        <div className="space-y-3">
          {settings.map((setting) => {
            const Icon = setting.icon;
            
            return (
              <motion.div
                key={setting.id}
                className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors"
                whileHover={{ x: 2 }}
              >
                <div className="flex items-center space-x-3">
                  <Icon size={20} className="text-gray-400" />
                  <div>
                    <h5 className="font-medium text-white text-sm">{setting.title}</h5>
                    <p className="text-xs text-gray-400">{setting.description}</p>
                  </div>
                </div>
                
                <motion.button
                  onClick={() => setting.onChange(!setting.value)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    setting.value ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span
                    className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                    animate={{ x: setting.value ? 6 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Data Management */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-white">Data</h4>
        <div className="space-y-2">
          <motion.button
            onClick={exportChats}
            className="w-full flex items-center justify-between p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-left"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center space-x-3">
              <Download size={20} className="text-gray-400" />
              <div>
                <h5 className="font-medium text-white text-sm">Export Chats</h5>
                <p className="text-xs text-gray-400">Download your chat history</p>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* About */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-white">About</h4>
        <div className="p-4 bg-gray-700/50 rounded-lg">
          <h5 className="font-medium text-white text-sm mb-2">RAG Chat Application</h5>
          <p className="text-xs text-gray-400 leading-relaxed">
            A modern Retrieval-Augmented Generation chat interface with advanced features
            including multiple personas, file context, and intelligent responses.
          </p>
          <div className="mt-3 pt-3 border-t border-gray-600">
            <p className="text-xs text-gray-500">Version 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;