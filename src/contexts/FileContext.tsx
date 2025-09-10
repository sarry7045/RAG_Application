import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  content?: string;
  uploadedAt: Date;
}

interface FileContextType {
  files: FileItem[];
  selectedFiles: string[];
  addFile: (file: Omit<FileItem, 'id' | 'uploadedAt'>) => void;
  removeFile: (fileId: string) => void;
  toggleFileSelection: (fileId: string) => void;
  clearFileSelection: () => void;
  selectAllFiles: () => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export const useFiles = () => {
  const context = useContext(FileContext);
  if (!context) {
    throw new Error('useFiles must be used within a FileProvider');
  }
  return context;
};

export const FileProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  const addFile = (fileData: Omit<FileItem, 'id' | 'uploadedAt'>) => {
    const newFile: FileItem = {
      ...fileData,
      id: Date.now().toString(),
      uploadedAt: new Date(),
    };
    setFiles(prev => [...prev, newFile]);
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
    setSelectedFiles(prev => prev.filter(id => id !== fileId));
  };

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    );
  };

  const clearFileSelection = () => {
    setSelectedFiles([]);
  };

  const clearAllFiles = () => {
    setFiles([]);
    setSelectedFiles([]);
  };

  const selectAllFiles = () => {
    setSelectedFiles(files.map(file => file.id));
  };

  return (
    <FileContext.Provider value={{
      files,
      selectedFiles,
      addFile,
      removeFile,
      toggleFileSelection,
      clearFileSelection,
      selectAllFiles,
      clearAllFiles,
    }}>
      {children}
    </FileContext.Provider>
  );
};