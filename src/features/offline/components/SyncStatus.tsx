import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Database } from 'lucide-react';

interface SyncStatusProps {
  syncState: 'idle' | 'syncing' | 'success' | 'error';
  pendingCount: number;
  onSyncNow?: () => void;
  isOnline: boolean;
}

export const SyncStatus: React.FC<SyncStatusProps> = ({
  syncState,
  pendingCount,
  onSyncNow,
  isOnline,
}) => {
  if (pendingCount === 0 && syncState === 'idle') return null;

  return (
    <AnimatePresence>
      {syncState === 'syncing' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-[#006097] text-white px-3 py-1.5 text-xs font-medium flex items-center justify-between z-40"
        >
          <div className="flex items-center space-x-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Synchronisation en cours ({pendingCount} action{pendingCount > 1 ? 's' : ''})...</span>
          </div>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">IndexedDB → Server</span>
        </motion.div>
      )}

      {syncState === 'idle' && pendingCount > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#ffba4b] text-[#1b1b1b] px-3 py-1.5 text-xs font-semibold flex items-center justify-between"
        >
          <div className="flex items-center space-x-2">
            <Database className="w-3.5 h-3.5" />
            <span>{pendingCount} action{pendingCount > 1 ? 's' : ''} en attente de synchronisation localement</span>
          </div>
          {isOnline && onSyncNow && (
            <button
              onClick={onSyncNow}
              className="bg-[#1b1b1b] text-white px-2 py-0.5 rounded text-[10px] uppercase font-bold hover:bg-black transition-colors"
            >
              Synchroniser
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
