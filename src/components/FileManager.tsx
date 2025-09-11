import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Image, Video, Music, X, Check, CheckSquare, Square } from 'lucide-react';
import { useFiles } from '../contexts/FileContext';
import { formatFileSize } from '../utils/formatUtils';

const FileManager: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [allSelected, setAllSelected] = useState(false);
  const {
    files,
    selectedFiles,
    addFile,
    removeFile,
    toggleFileSelection,
    clearFileSelection,
    selectAllFiles,
    clearAllFiles,
  } = useFiles();

  useEffect(() => {
    setAllSelected(files.length > 0 && selectedFiles.length === files.length);
  }, [files.length, selectedFiles.length]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (!uploadedFiles) return;

    Array.from(uploadedFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        addFile({
          name: file.name,
          type: file.type,
          size: file.size,
          content: e.target?.result as string,
        });
      };
      if (file.type.startsWith('text/') || file.type === 'application/json') {
        reader.readAsText(file);
      } else {
        reader.readAsDataURL(file);
      }
    });
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSelectToggle = () => {
    if (allSelected) {
      clearFileSelection();
    } else {
      selectAllFiles();
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.startsWith('video/')) return Video;
    if (type.startsWith('audio/')) return Music;
    return FileText;
  };

  const getFileColor = (type: string) => {
    if (type.startsWith('image/')) return 'text-green-400';
    if (type.startsWith('video/')) return 'text-red-400';
    if (type.startsWith('audio/')) return 'text-yellow-400';
    return 'text-blue-400';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-400">File Management</h3>
        {files.length > 0 && (
          <div className="flex space-x-2">
            <motion.button
              onClick={handleSelectToggle}
              className="text-xs px-2 py-1 bg-blue-600 hover:bg-blue-500 rounded transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {allSelected ? 'Unselect All' : 'Select All'}
            </motion.button>
            <motion.button
              onClick={clearAllFiles}
              className="text-xs px-2 py-1 bg-gray-600 hover:bg-gray-500 rounded transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Clear All Files
            </motion.button>
          </div>
        )}
      </div>

      {/* File Upload Area */}
      <motion.div
        className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-gray-500 transition-colors cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Upload size={32} className="mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-400 mb-1">Click to upload files</p>
        <p className="text-xs text-gray-500">Support for multiple file types</p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileUpload}
          className="hidden"
          accept="*/*"
        />
      </motion.div>

      {/* Selected Files Count */}
      {selectedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-blue-600/20 border border-blue-500 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <CheckSquare size={16} className="text-blue-400" />
            <span className="text-sm text-blue-300">
              {selectedFiles.length} file{selectedFiles.length !== 1 ? 's' : ''} selected for context
            </span>
          </div>
        </motion.div>
      )}

      {/* File List */}
      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
        <AnimatePresence>
          {files.map((file) => {
            const Icon = getFileIcon(file.type);
            const isSelected = selectedFiles.includes(file.id);
            
            return (
              <motion.div
                key={file.id}
                layout
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className={`group p-3 rounded-lg border transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-600/20 border-blue-500'
                    : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleFileSelection(file.id)}
                    className="flex-shrink-0"
                  >
                    {isSelected ? (
                      <CheckSquare size={20} className="text-blue-400" />
                    ) : (
                      <Square size={20} className="text-gray-400 hover:text-gray-300" />
                    )}
                  </button>
                  
                  <Icon size={20} className={getFileColor(file.type)} />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{file.name}</h4>
                    <p className="text-xs text-gray-400">
                      {formatFileSize(file.size)} • {file.type || 'Unknown type'}
                    </p>
                  </div>
                  
                  <motion.button
                    onClick={() => removeFile(file.id)}
                    className="p-1 text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={16} />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {files.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <FileText size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">No files uploaded yet</p>
          <p className="text-xs">Upload files to use in your conversations</p>
        </div>
      )}
    </div>
  );
};

export default FileManager;