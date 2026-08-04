import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface OfflineIndicatorProps {
  isOnline: boolean;
  isSimulatedOffline: boolean;
  onToggleSimulatedOffline: () => void;
  pendingCount?: number;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  isOnline,
  isSimulatedOffline,
  onToggleSimulatedOffline,
  pendingCount = 0,
}) => {
  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={onToggleSimulatedOffline}
        title={isSimulatedOffline ? "Réactiver le mode réseau" : "Simuler le mode hors-connexion"}
        className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-xs border ${
          isOnline
            ? 'bg-[#e6f7f0] text-[#00875a] border-[#00875a]/30 hover:bg-[#00875a] hover:text-white'
            : 'bg-[#ffdad6] text-[#ba0030] border-[#ba0030]/30 hover:bg-[#ba0030] hover:text-white'
        }`}
      >
        {isOnline ? (
          <>
            <Wifi className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">En Ligne</span>
          </>
        ) : (
          <>
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span>Hors Ligne</span>
          </>
        )}
      </button>

      {pendingCount > 0 && (
        <span className="bg-[#ffba4b] text-[#1b1b1b] px-2 py-0.5 rounded-full text-[10px] font-bold animate-pulse">
          {pendingCount} sync
        </span>
      )}
    </div>
  );
};
