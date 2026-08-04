import React, { useState, useEffect } from 'react';
import { CheckCircle2, Lock, Shield, Trophy, Database, RefreshCw, Layers, Award, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckpointRecord, SyncQueueItem } from '../offline/database';
import { getPendingSyncItems } from '../offline/sync.queue';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';

interface ProgressMapViewProps {
  checkpoints: CheckpointRecord[];
  onSelectCheckpoint: (id: number) => void;
  xp: number;
  isOnline: boolean;
  onTriggerSync: () => void;
}

export const ProgressMapView: React.FC<ProgressMapViewProps> = ({
  checkpoints,
  onSelectCheckpoint,
  xp,
  isOnline,
  onTriggerSync,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'track' | 'queue'>('track');
  const [syncQueueItems, setSyncQueueItems] = useState<SyncQueueItem[]>([]);

  const completedCount = checkpoints.filter((c) => c.isCompleted).length;
  const progressPercent = Math.round((completedCount / (checkpoints.length || 1)) * 100);

  const loadQueue = async () => {
    const items = await getPendingSyncItems();
    setSyncQueueItems(items);
  };

  useEffect(() => {
    loadQueue();
    const interval = setInterval(loadQueue, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* Title & Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-1"
      >
        <h1 className="text-2xl font-extrabold text-[#1b1b1b]">Progression du Trek</h1>
        <p className="text-xs text-[#404851]">
          17 Objectifs de Développement Durable à débloquer
        </p>
      </motion.div>

      {/* Sub Tabs Selector with Motion */}
      <div className="flex bg-[#e2e2e2] p-1 rounded-2xl relative">
        <button
          onClick={() => setActiveSubTab('track')}
          className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-colors relative z-10 ${
            activeSubTab === 'track'
              ? 'text-[#006097]'
              : 'text-[#404851] hover:text-[#1b1b1b]'
          }`}
        >
          {activeSubTab === 'track' && (
            <motion.div
              layoutId="progressSubTab"
              className="absolute inset-0 bg-white rounded-xl shadow-xs -z-10"
              transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            />
          )}
          Parcours ODD ({completedCount}/17)
        </button>
        <button
          onClick={() => {
            setActiveSubTab('queue');
            loadQueue();
          }}
          className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-colors relative z-10 flex items-center justify-center space-x-1 ${
            activeSubTab === 'queue'
              ? 'text-[#006097]'
              : 'text-[#404851] hover:text-[#1b1b1b]'
          }`}
        >
          {activeSubTab === 'queue' && (
            <motion.div
              layoutId="progressSubTab"
              className="absolute inset-0 bg-white rounded-xl shadow-xs -z-10"
              transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            />
          )}
          <Database className="w-3.5 h-3.5" />
          <span>Queue Sync ({syncQueueItems.length})</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'track' ? (
          <motion.div
            key="track"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* Trek Progress Header Box */}
            <div className="bg-gradient-to-r from-[#006097] to-[#007abd] text-white rounded-3xl p-5 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest block">
                    Complétion globale
                  </span>
                  <span className="text-3xl font-extrabold">
                    <AnimatedCounter value={progressPercent} />%
                  </span>
                </div>

                <div className="bg-white/20 px-3 py-1.5 rounded-2xl flex items-center space-x-1.5 text-xs font-bold backdrop-blur-xs">
                  <Trophy className="w-4 h-4 text-[#ffba4b]" />
                  <span><AnimatedCounter value={xp} /> XP</span>
                </div>
              </div>

              <div className="w-full bg-black/20 h-2.5 rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="bg-[#ffba4b] h-full rounded-full"
                />
              </div>
            </div>

            {/* List of 17 ODD Checkpoints with Stagger */}
            <StaggerContainer className="space-y-2.5">
              {checkpoints.map((cp) => (
                <StaggerItem
                  key={cp.id}
                  onClick={() => onSelectCheckpoint(cp.id)}
                >
                  <div
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer shadow-xs ${
                      cp.isCompleted
                        ? 'bg-[#e6f7f0] border-[#00875a] text-[#00875a]'
                        : 'bg-white border-[#e2e2e2] text-[#1b1b1b] hover:border-[#006097]'
                    }`}
                  >
                    <div className="flex items-center space-x-3 truncate pr-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          cp.isCompleted
                            ? 'bg-[#00875a] text-white'
                            : 'bg-[#006097] text-white'
                        }`}
                      >
                        ODD {cp.oddNumber}
                      </div>

                      <div className="truncate">
                        <span className="font-extrabold text-sm block truncate">
                          {cp.title}
                        </span>
                        <span className="text-[11px] text-[#404851] truncate block">
                          {cp.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {cp.isCompleted ? (
                        <span className="bg-[#00875a] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Validé</span>
                        </span>
                      ) : (
                        <span className="bg-[#e6f3fa] text-[#006097] px-2.5 py-1 rounded-full text-[10px] font-bold">
                          Explorer
                        </span>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        ) : (
          /* Queue Sync Inspector View */
          <motion.div
            key="queue"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-3xl p-5 border border-[#e2e2e2] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#1b1b1b]">
                    File de Synchronisation Offline
                  </h3>
                  <p className="text-xs text-[#404851]">
                    Stockage local IndexedDB (Dexie) • Sync automatique au retour du réseau
                  </p>
                </div>

                <motion.button
                  whileHover={isOnline && syncQueueItems.length > 0 ? { scale: 1.05 } : {}}
                  whileTap={isOnline && syncQueueItems.length > 0 ? { scale: 0.95 } : {}}
                  onClick={onTriggerSync}
                  disabled={!isOnline || syncQueueItems.length === 0}
                  className={`p-2.5 rounded-xl font-bold text-xs flex items-center space-x-1 ${
                    isOnline && syncQueueItems.length > 0
                      ? 'bg-[#006097] text-white hover:bg-[#007abd] cursor-pointer'
                      : 'bg-[#e2e2e2] text-[#707882] cursor-not-allowed'
                  }`}
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Sync Now</span>
                </motion.button>
              </div>

              {syncQueueItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#00875a] font-bold bg-[#e6f7f0] rounded-2xl border border-[#00875a]/30">
                  ✅ Aucune action en attente. Toutes les données sont synchronisées !
                </div>
              ) : (
                <StaggerContainer className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {syncQueueItems.map((item) => (
                    <StaggerItem
                      key={item.id}
                      className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl flex items-center justify-between text-xs font-mono"
                    >
                      <div>
                        <span className="font-bold text-[#006097] block">
                          #{item.id} • {item.type}
                        </span>
                        <span className="text-[10px] text-[#707882]">
                          {new Date(item.createdAt).toLocaleTimeString()}
                        </span>
                      </div>

                      <span className="bg-[#ffba4b] text-[#1b1b1b] px-2 py-0.5 rounded text-[10px] font-bold">
                        {item.status}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
