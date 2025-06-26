import React from 'react';
import { motion } from 'framer-motion';

interface FloatingAssistantButtonProps {
  onClick: () => void;
  isActive: boolean;
}

export default function FloatingAssistantButton({ onClick, isActive }: FloatingAssistantButtonProps) {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 2 }}
    >
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`relative w-16 h-16 rounded-full shadow-2xl backdrop-blur-md border transition-all duration-300 ${
          isActive 
            ? 'bg-blue-600 border-blue-400 shadow-blue-500/50' 
            : 'bg-slate-800/80 border-slate-600/50 shadow-slate-900/50 hover:bg-slate-700/80'
        }`}
      >
        {/* Pulse animation ring */}
        <motion.div
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`absolute inset-0 rounded-full border-2 ${
            isActive ? 'border-blue-400' : 'border-slate-500'
          }`}
        />
        
        {/* Assistant avatar */}
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-2xl"
        >
          👩‍💼
        </motion.div>
        
        {/* Notification dot */}
        {!isActive && (
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center"
          >
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </motion.div>
        )}
      </motion.button>
    </motion.div>
  );
}