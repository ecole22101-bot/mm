import React, { useState } from 'react';
import { Trophy, Medal, Crown, Star, Flame, Award, Shield, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticipantRecord } from '../offline/database';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';

interface LeaderboardViewProps {
  currentParticipant: ParticipantRecord | null;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ currentParticipant }) => {
  const [activeTab, setActiveTab] = useState<'individual' | 'regional'>('individual');

  const topParticipants = [
    { rank: 1, name: 'Awa Diop', region: 'Dakar', xp: 2150, badges: 12, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
    { rank: 2, name: 'Mamadou Ndiaye', region: 'Thiès', xp: 1980, badges: 11, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
    { rank: 3, name: 'Fatou Sow', region: 'Saint-Louis', xp: 1850, badges: 10, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop' },
    { rank: 4, name: 'Papa Malick', region: 'Dakar', xp: currentParticipant?.xp || 1250, badges: 3, isUser: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
    { rank: 5, name: 'Ibrahima Fall', region: 'Ziguinchor', xp: 1180, badges: 7 },
    { rank: 6, name: 'Aminata Ba', region: 'Kaolack', xp: 1100, badges: 6 },
    { rank: 7, name: 'Cheikh Sarr', region: 'Louga', xp: 950, badges: 5 },
  ];

  const regionalRankings = [
    { rank: 1, name: 'Dakar', xpTotal: 48500, participants: 480 },
    { rank: 2, name: 'Thiès', xpTotal: 34200, participants: 290 },
    { rank: 3, name: 'Saint-Louis', xpTotal: 28900, participants: 210 },
    { rank: 4, name: 'Ziguinchor', xpTotal: 21400, participants: 180 },
    { rank: 5, name: 'Kaolack', xpTotal: 16800, participants: 140 },
  ];

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-1"
      >
        <h1 className="text-2xl font-extrabold text-[#1b1b1b] flex items-center justify-center space-x-2">
          <Trophy className="w-6 h-6 text-[#ffba4b]" />
          <span>Classement ODD</span>
        </h1>
        <p className="text-xs text-[#404851]">
          Découvrez les meilleurs randonneurs et régions engagées
        </p>
      </motion.div>

      {/* Tabs Switcher with Motion layoutId */}
      <div className="flex bg-[#e2e2e2] p-1 rounded-2xl relative">
        <button
          onClick={() => setActiveTab('individual')}
          className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-colors relative z-10 ${
            activeTab === 'individual'
              ? 'text-[#006097]'
              : 'text-[#404851] hover:text-[#1b1b1b]'
          }`}
        >
          {activeTab === 'individual' && (
            <motion.div
              layoutId="leaderboardTab"
              className="absolute inset-0 bg-white rounded-xl shadow-xs -z-10"
              transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            />
          )}
          Classement Jeunes
        </button>
        <button
          onClick={() => setActiveTab('regional')}
          className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-colors relative z-10 ${
            activeTab === 'regional'
              ? 'text-[#006097]'
              : 'text-[#404851] hover:text-[#1b1b1b]'
          }`}
        >
          {activeTab === 'regional' && (
            <motion.div
              layoutId="leaderboardTab"
              className="absolute inset-0 bg-white rounded-xl shadow-xs -z-10"
              transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            />
          )}
          Défi Régional
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'individual' ? (
          <motion.div
            key="individual"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* Olympic Podium (Top 3) */}
            <div className="bg-[#f4f8fa] p-5 rounded-3xl border border-[#e2e2e2] shadow-xs">
              <h3 className="text-xs font-bold text-center text-[#006097] uppercase tracking-wider mb-4 flex items-center justify-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
                <span>Podium Olympique Jeunesse</span>
              </h3>

              <div className="flex items-end justify-center space-x-3">
                {/* Silver (Rank 2) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative mb-1">
                    <img
                      src={topParticipants[1].avatar}
                      alt={topParticipants[1].name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-slate-300 shadow-xs"
                    />
                    <div className="absolute -top-2 -right-1 bg-slate-300 text-slate-800 p-0.5 rounded-full text-[10px] font-bold">
                      2
                    </div>
                  </div>
                  <div className="bg-slate-100 border border-slate-200 text-[#1b1b1b] p-3 rounded-2xl w-24 text-center">
                    <span className="text-[11px] font-extrabold block truncate">{topParticipants[1].name}</span>
                    <span className="text-[10px] text-[#006097] font-extrabold block">
                      <AnimatedCounter value={topParticipants[1].xp} /> XP
                    </span>
                  </div>
                </motion.div>

                {/* Gold (Rank 1) */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Crown className="w-6 h-6 text-[#ffba4b]" />
                  </motion.div>
                  <div className="relative mb-1">
                    <img
                      src={topParticipants[0].avatar}
                      alt={topParticipants[0].name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#ffba4b] shadow-md"
                    />
                    <div className="absolute -top-2 -right-1 bg-[#ffba4b] text-[#1b1b1b] p-1 rounded-full text-xs font-extrabold">
                      1
                    </div>
                  </div>
                  <div className="bg-[#fff8eb] border border-[#ffba4b]/40 text-[#1b1b1b] p-3.5 rounded-2xl w-28 text-center shadow-xs">
                    <span className="text-xs font-extrabold block truncate">{topParticipants[0].name}</span>
                    <span className="text-xs text-[#7e5300] font-extrabold block">
                      <AnimatedCounter value={topParticipants[0].xp} /> XP
                    </span>
                  </div>
                </motion.div>

                {/* Bronze (Rank 3) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative mb-1">
                    <img
                      src={topParticipants[2].avatar}
                      alt={topParticipants[2].name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-700 shadow-xs"
                    />
                    <div className="absolute -top-2 -right-1 bg-amber-700 text-white p-0.5 rounded-full text-[10px] font-bold">
                      3
                    </div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 text-[#1b1b1b] p-3 rounded-2xl w-24 text-center">
                    <span className="text-[11px] font-extrabold block truncate">{topParticipants[2].name}</span>
                    <span className="text-[10px] text-amber-800 font-extrabold block">
                      <AnimatedCounter value={topParticipants[2].xp} /> XP
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Full Participant List with Stagger */}
            <StaggerContainer className="space-y-2">
              {topParticipants.map((p) => (
                <StaggerItem
                  key={p.rank}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                    p.isUser
                      ? 'bg-[#e6f3fa] border-2 border-[#006097] text-[#006097] shadow-sm'
                      : 'bg-white border-[#e2e2e2] text-[#1b1b1b]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 text-center text-xs font-extrabold text-[#707882]">
                      #{p.rank}
                    </span>

                    <div className="w-9 h-9 rounded-full bg-[#f3f3f3] flex items-center justify-center font-bold text-xs text-[#006097]">
                      {p.name.charAt(0)}
                    </div>

                    <div>
                      <span className="font-extrabold text-sm block">
                        {p.name} {p.isUser && '(Vous)'}
                      </span>
                      <span className="text-[11px] text-[#404851]">
                        {p.region} • {p.badges} badges
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-extrabold text-sm text-[#006097]">
                      <AnimatedCounter value={p.xp} /> XP
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        ) : (
          /* Regional Leaderboard with Stagger */
          <motion.div
            key="regional"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <StaggerContainer className="space-y-3">
              {regionalRankings.map((r) => (
                <StaggerItem
                  key={r.rank}
                  className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs ${
                        r.rank === 1
                          ? 'bg-[#ffba4b] text-[#1b1b1b]'
                          : 'bg-[#006097] text-white'
                      }`}
                    >
                      #{r.rank}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-[#1b1b1b]">{r.name}</h4>
                      <p className="text-[11px] text-[#404851]">{r.participants} jeunes actifs</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-extrabold text-[#00875a]">
                      <AnimatedCounter value={r.xpTotal} /> XP
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
