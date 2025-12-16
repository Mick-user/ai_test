
import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring' }}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-red-500 flex items-center justify-center shadow-lg"
        >
          <Bot className="w-5 h-5 text-white" />
        </motion.div>
      )}
      
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`max-w-[70%] rounded-2xl p-4 shadow-lg ${
          isUser
            ? 'bg-gradient-to-br from-red-500 to-red-600 text-white rounded-tr-none'
            : 'bg-white/95 text-gray-800 rounded-tl-none border-2 border-green-300'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
        </p>
        <p className={`text-xs mt-2 ${isUser ? 'text-red-100' : 'text-gray-500'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </motion.div>
      
      {isUser && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring' }}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-red-500 flex items-center justify-center shadow-lg"
        >
          <User className="w-5 h-5 text-white" />
        </motion.div>
      )}
    </motion.div>
  );
};

export default ChatMessage;
