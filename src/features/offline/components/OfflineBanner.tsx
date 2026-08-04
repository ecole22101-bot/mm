import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff, ShieldAlert } from 'lucide-react';

interface OfflineBannerProps {
  isOnline: boolean;
  isSimulated?: boolean;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ isOnline, isSimulated }) => {
  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-[#ba0030] text-white px-4 py-2 text-xs font-semibold flex items-center justify-between shadow-sm z-50 sticky top-0"
        >
          <div className="flex items-center space-x-2">
            <WifiOff className="w-4 h-4 animate-pulse shrink-0" />
            <span>
              Mode hors connexion {isSimulated ? '(Simulation déconnectée)' : ''} — Scan QR Code & Quizzes fonctionnels 100% Offline
            </span>
          </div>
          <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">
            Offline First
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
