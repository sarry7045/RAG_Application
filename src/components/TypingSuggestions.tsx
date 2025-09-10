import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

interface TypingSuggestionsProps {
  input: string;
  onSuggestionClick: (suggestion: string) => void;
}

const TypingSuggestions: React.FC<TypingSuggestionsProps> = ({ input, onSuggestionClick }) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock suggestions - in a real app, these would come from an API
  const mockSuggestions = [
    "Can you help me understand",
    "What are the best practices for",
    "How do I implement",
    "Can you explain the difference between",
    "What would you recommend for",
    "How can I optimize",
    "What are some examples of",
    "Could you walk me through",
  ];

  useEffect(() => {
    if (input.length > 2) {
      setIsLoading(true);
      
      // Simulate API delay
      const timeout = setTimeout(() => {
        const relevantSuggestions = mockSuggestions
          .filter(suggestion => 
            suggestion.toLowerCase().includes(input.toLowerCase()) ||
            input.toLowerCase().includes(suggestion.toLowerCase().split(' ')[0])
          )
          .slice(0, 3);
          
        setSuggestions(relevantSuggestions);
        setIsLoading(false);
      }, 300);

      return () => clearTimeout(timeout);
    } else {
      setSuggestions([]);
      setIsLoading(false);
    }
  }, [input]);

  if (suggestions.length === 0 && !isLoading) return null;

  return (
    <div className="mb-3">
      <AnimatePresence>
        {(suggestions.length > 0 || isLoading) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb size={16} className="text-yellow-400" />
              <span className="text-xs text-gray-400">Suggestions</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {isLoading ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-400"
                >
                  Loading suggestions...
                </motion.div>
              ) : (
                suggestions.map((suggestion, index) => (
                  <motion.button
                    key={suggestion}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => onSuggestionClick(suggestion + ' ')}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-full text-sm text-gray-300 hover:text-white transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {suggestion}
                  </motion.button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TypingSuggestions;