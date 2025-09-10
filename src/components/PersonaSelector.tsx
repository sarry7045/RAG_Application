import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bot, Briefcase, BookOpen, Code, Heart } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';

const personas = [
  {
    id: 'general',
    name: 'General Assistant',
    description: 'A helpful and knowledgeable general-purpose assistant',
    icon: Bot,
    color: 'bg-blue-500',
  },
  {
    id: 'professional',
    name: 'Professional Advisor',
    description: 'Business-focused with formal communication style',
    icon: Briefcase,
    color: 'bg-purple-500',
  },
  {
    id: 'teacher',
    name: 'Educational Tutor',
    description: 'Patient teacher that explains concepts clearly',
    icon: BookOpen,
    color: 'bg-green-500',
  },
  {
    id: 'developer',
    name: 'Code Assistant',
    description: 'Technical expert for programming and development',
    icon: Code,
    color: 'bg-orange-500',
  },
  {
    id: 'creative',
    name: 'Creative Writer',
    description: 'Imaginative and artistic with creative flair',
    icon: Heart,
    color: 'bg-pink-500',
  },
];

const PersonaSelector: React.FC = () => {
  const { currentPersona, setCurrentPersona } = useChat();

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-400 mb-4">Choose a Persona</h3>
      
      <div className="space-y-2">
        {personas.map((persona) => {
          const Icon = persona.icon;
          const isSelected = currentPersona === persona.name;
          
          return (
            <motion.button
              key={persona.id}
              onClick={() => setCurrentPersona(persona.name)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-blue-500 bg-blue-500/20'
                  : 'border-gray-600 bg-gray-700/50 hover:border-gray-500 hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${persona.color}`}>
                  <Icon size={20} className="text-white" />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{persona.name}</h4>
                  <p className="text-sm text-gray-400">{persona.description}</p>
                </div>
                
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-3 h-3 bg-blue-500 rounded-full"
                  />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
        <h4 className="font-medium text-white mb-2">Current Selection</h4>
        <p className="text-sm text-gray-300">
          <strong>{currentPersona}</strong> is currently selected for new conversations.
        </p>
      </div>
    </div>
  );
};

export default PersonaSelector;