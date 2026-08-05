import React from 'react';
import { motion } from 'motion/react';
import { Bot, Sparkles } from 'lucide-react';

interface AIFloatingButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export const AIFloatingButton: React.FC<AIFloatingButtonProps> = ({ onClick, isOpen }) => {
  if (isOpen) return null;

  return (
    <motion.button
      id="ai-assistant-floating-btn"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 sm:bottom-6 right-4 sm:right-6 z-40 bg-linear-to-r from-[#006097] to-[#00875a] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-lg border-2 border-white flex items-center space-x-2.5 hover:shadow-xl transition-shadow group"
      aria-label="Ouvrir l'Assistant IA UNFPA"
    >
      <div className="relative">
        <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#ffba4b] rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#ffba4b] rounded-full" />
      </div>

      <div className="hidden sm:flex flex-col text-left">
        <span className="text-[11px] font-extrabold leading-tight flex items-center space-x-1">
          <span>Assistant IA</span>
          <Sparkles className="w-3 h-3 text-[#ffba4b]" />
        </span>
        <span className="text-[9px] text-white/90 font-medium">Posez vos questions</span>
      </div>
    </motion.button>
  );
};
