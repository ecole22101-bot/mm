import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface SuccessSyncProps {
  syncState: 'idle' | 'syncing' | 'success' | 'error';
  lastSyncedCount: number;
}

export const SuccessSync: React.FC<SuccessSyncProps> = ({ syncState, lastSyncedCount }) => {
  return (
    <AnimatePresence>
      {syncState === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-[#00875a] text-white px-3 py-1.5 text-xs font-semibold flex items-center space-x-2 z-50 shadow-md"
        >
          <CheckCircle2 className="w-4 h-4 text-white" />
          <span>Données synchronisées avec succès ! ({lastSyncedCount} élément{lastSyncedCount > 1 ? 's' : ''})</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
