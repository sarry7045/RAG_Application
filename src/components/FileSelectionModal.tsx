import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Check, MessageSquare } from 'lucide-react';
import { useFiles } from '../contexts/FileContext';
import { formatFileSize } from '../utils/formatUtils';
import { formatDistanceToNow } from '../utils/dateUtils';

interface FileSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartChat: (selectedFileIds: string[]) => void;
  initialSelectedFiles?: string[];
  isEditMode?: boolean;
}

const FileSelectionModal: React.FC<FileSelectionModalProps> = ({
  isOpen,
  onClose,
  onStartChat,
  initialSelectedFiles = [],
  isEditMode = false
}) => {
  const { files } = useFiles();
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>(initialSelectedFiles);

  // Update selected files when modal opens with initial selection
  React.useEffect(() => {
    if (isOpen) {
      setSelectedFileIds(initialSelectedFiles);
    }
  }, [isOpen]);

  const toggleFileSelection = (fileId: string) => {
    setSelectedFileIds(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleStartChat = () => {
    onStartChat(selectedFileIds);
    onClose();
  };

  const handleSelectAll = () => {
    setSelectedFileIds(files.map(file => file.id));
  };

  const handleUnselectAll = () => {
    setSelectedFileIds([]);
  };

  const isAllSelected = files.length > 0 && selectedFileIds.length === files.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="bg-gray-800 rounded-xl border border-blue-500/30 p-6 max-w-2xl w-full mx-4 shadow-2xl max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <MessageSquare size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {isEditMode ? 'Edit Selected Files' : 'Start New Chat'}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {isEditMode ? 'Modify files for this conversation' : 'Select files to include in your conversation'}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* File Selection Controls */}
            {files.length > 0 && (
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700">
                <div className="text-sm text-gray-400">
                  {selectedFileIds.length} of {files.length} files selected
                </div>
                <div className="flex space-x-2">
                  {!isAllSelected ? (
                    <button
                      onClick={handleSelectAll}
                      className="px-3 py-1 text-xs bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-md hover:bg-blue-600/30 transition-colors"
                    >
                      Select All
                    </button>
                  ) : (
                    <button
                      onClick={handleUnselectAll}
                      className="px-3 py-1 text-xs bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors"
                    >
                      Unselect All
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Files List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide space-y-2 mb-6">
              {files.length === 0 ? (
                <div className="text-center py-12">
                  <FileText size={48} className="text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-2">No files uploaded yet</p>
                  <p className="text-gray-500 text-sm">Upload files in the Files section to include them in your chats</p>
                </div>
              ) : (
                files.map((file) => {
                  const isSelected = selectedFileIds.includes(file.id);
                  return (
                    <motion.div
                      key={file.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-blue-600/20 border-blue-500 shadow-lg'
                          : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700 hover:border-gray-500'
                      }`}
                      onClick={() => toggleFileSelection(file.id)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isSelected ? 'bg-blue-600' : 'bg-gray-600'
                        }`}>
                          {isSelected ? (
                            <Check size={20} className="text-white" />
                          ) : (
                            <FileText size={20} className="text-gray-300" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-white truncate">{file.name}</h4>
                            <span className="text-xs text-gray-400 ml-2">{formatFileSize(file.size)}</span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs text-gray-500 uppercase">{file.type}</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">{formatDistanceToNow(file.uploadedAt)}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex space-x-3 pt-4 border-t border-gray-700">
              <motion.button
                onClick={onClose}
                className="flex-1 px-4 py-3 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              
              <motion.button
                onClick={handleStartChat}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg font-medium transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageSquare size={18} />
                <span>{isEditMode ? 'Update Files' : 'Start Chat'}</span>
                {selectedFileIds.length > 0 && (
                  <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                    {selectedFileIds.length}
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FileSelectionModal;