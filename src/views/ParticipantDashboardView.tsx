import React, { useState } from 'react';
import {
  QrCode, Map, Trophy, Award, BookOpen, Clock, Bell, ArrowRight, ShieldCheck,
  Sparkles, CheckCircle2, UserCheck, Flame, Layers, Settings, ChevronRight, X,
  ExternalLink, Share2, Download, User, HeartPulse, Flag, Zap, Compass, Check,
  Target, Navigation, PhoneCall, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticipantRecord, CheckpointRecord } from '../offline/database';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';
import { FloatingElement, PulseBeacon } from '../components/motion-ui/FloatingElement';
import { BadgeQRModal } from '../components/BadgeQRModal';

interface ParticipantDashboardViewProps {
  participant: ParticipantRecord;
  checkpoints: CheckpointRecord[];
  onNavigateTab: (tab: string) => void;
}

export const ParticipantDashboardView: React.FC<ParticipantDashboardViewProps> = ({
  participant,
  checkpoints,
  onNavigateTab,
}) => {
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showQuickProfileModal, setShowQuickProfileModal] = useState(false);
  const [showQuickQrModal, setShowQuickQrModal] = useState(false);

  const completedCount = participant.completedCheckpoints?.length || 1;
  const totalCheckpoints = checkpoints.length || 17;
  const progressPercent = Math.round((completedCount / totalCheckpoints) * 100);
  const completedQuizCount = participant.completedQuizIds?.length || 6;
  const teamName = participant.teamName || 'Dakar Jeunes';
  const firstName = participant.fullName ? participant.fullName.split(' ')[0] : 'Participant';

  // Determine Next Checkpoint
  const nextCheckpointIndex = completedCount < totalCheckpoints ? completedCount : totalCheckpoints - 1;
  const nextCheckpoint = checkpoints[nextCheckpointIndex] || {
    id: 2,
    oddNumber: 2,
    title: 'Faim Zéro & Nutrition Durable',
    theme: 'Sécurité Alimentaire & Climat',
    locationName: 'Jardin Botanique / Souvenir',
    xpReward: 150
  };

  const notificationsList = participant.notifications || [
    { id: '1', title: 'Bienvenue sur EcoTrek Sénégal !', body: 'Votre Badge Numérique officiel est activé. Préparez-vous à scanner les 17 balises ODD.', date: 'Aujourd\'hui 08:00', read: false, type: 'info' },
    { id: '2', title: 'Nouveau Quiz Santé SR Disponible', body: 'Le quiz sur la Santé Reproductive & VBG vous attend au Checkpoint ODD 3.', date: 'Aujourd\'hui 09:15', read: false, type: 'success' },
    { id: '3', title: 'Classement Régional en Direct', body: 'Votre région Dakar est actuellement dans le Top 3 national ! Continuez à marcher.', date: 'Aujourd\'hui 10:30', read: true, type: 'alert' }
  ];

  const unreadCount = notificationsList.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto px-3.5 sm:px-4 py-4 space-y-4 sm:space-y-5 no-scrollbar">
      {/* 🌟 HERO PARTICIPANT BANNER CARD - REDESIGNED & ULTRA ENGAGING */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative bg-linear-to-br from-[#003e66] via-[#005a8f] to-[#007a52] rounded-3xl p-5 sm:p-6 text-white shadow-xl overflow-hidden border border-white/20"
      >
        {/* Ambient background glow & subtle decorative pattern */}
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-[#ffba4b]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-[#00875a]/25 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* TOP ROW: Badges + User Controls (Notifications & Avatar) */}
          <div className="flex items-start justify-between gap-2">
            {/* Badges and tags */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="bg-emerald-500/90 text-white text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center space-x-1.5 shadow-xs border border-emerald-300/40">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>Badge Actif</span>
              </span>

              <span className="bg-white/15 hover:bg-white/20 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-white/25 flex items-center space-x-1">
                <span>🇸🇳</span>
                <span>{teamName}</span>
              </span>

              <span className="hidden xs:inline-flex bg-[#ffba4b]/20 text-[#ffba4b] text-[10px] font-black px-2.5 py-0.5 rounded-full border border-[#ffba4b]/30 items-center space-x-1">
                <Sparkles className="w-3 h-3 text-[#ffba4b]" />
                <span>{participant.region}</span>
              </span>
            </div>

            {/* Avatar & Notification Bell & Quick Pass */}
            <div className="flex items-center space-x-2 shrink-0">
              {/* Quick QR Pass Button */}
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowQuickQrModal(true)}
                title="Afficher mon QR Code"
                className="bg-white/15 hover:bg-white/25 backdrop-blur-md p-2 rounded-2xl border border-white/25 text-white transition-all cursor-pointer shadow-xs"
              >
                <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-[#ffba4b]" />
              </motion.button>

              {/* Notification Bell */}
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowNotificationsModal(true)}
                title="Notifications"
                className="relative bg-white/15 hover:bg-white/25 backdrop-blur-md p-2 rounded-2xl border border-white/25 text-white transition-all cursor-pointer shadow-xs"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-[#ba0030] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#005a8f] shadow-xs"
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Profile Avatar Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowQuickProfileModal(true)}
                title="Mon Profil & Niveau"
                className="relative p-1 bg-white/15 hover:bg-white/25 backdrop-blur-md rounded-2xl border border-white/25 text-white transition-all cursor-pointer shadow-xs group flex items-center justify-center shrink-0"
              >
                <div className="relative shrink-0">
                  <img
                    src={participant.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'}
                    alt={participant.fullName}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover border-2 border-amber-300 shadow-xs group-hover:ring-2 group-hover:ring-white transition-all"
                  />
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#005a8f] flex items-center justify-center text-[7px] font-bold text-white shadow-xs">
                    ✓
                  </span>
                </div>
              </motion.button>
            </div>
          </div>

          {/* MIDDLE: Greeting & Live Participant Stats */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center space-x-2">
                <span>Bonjour, {firstName}</span>
                <motion.span
                  animate={{ rotate: [0, 15, -10, 15, 0] }}
                  transition={{ repeat: Infinity, duration: 3, repeatDelay: 4 }}
                >
                  <Sparkles className="w-5 h-5 text-[#ffba4b] inline-block" />
                </motion.span>
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-white/90 font-medium">
              Prêt pour la randonnée connectée UNFPA Sénégal ?
            </p>

            {/* Quick Micro-Stats Pill Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex items-center space-x-1.5 bg-black/25 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 text-[11px] font-black text-[#ffba4b]">
                <Flame className="w-3.5 h-3.5 fill-[#ffba4b]" />
                <span>{participant.xp} XP</span>
              </div>

              <div className="inline-flex items-center space-x-1.5 bg-black/25 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 text-[11px] font-bold text-emerald-300">
                <Trophy className="w-3.5 h-3.5 text-emerald-300" />
                <span>Rang #8 Régional</span>
              </div>

              <div className="inline-flex items-center space-x-1.5 bg-black/25 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 text-[11px] font-bold text-sky-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
                <span>{completedCount}/{totalCheckpoints} ODD Validés</span>
              </div>
            </div>
          </div>

          {/* BOTTOM: Dynamic Glowing Progress Bar & Next Checkpoint Recommendation */}
          <div className="space-y-2 pt-2 border-t border-white/15">
            <div className="flex justify-between items-center text-xs font-black">
              <span className="text-white/90 flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5 text-[#ffba4b]" />
                <span>Progression du Trek ODD</span>
              </span>
              <span className="text-[#ffba4b] bg-black/30 px-2 py-0.5 rounded-lg border border-white/10 font-black">
                {completedCount}/{totalCheckpoints} étapes ({progressPercent}%)
              </span>
            </div>

            {/* Animated Gradient Bar */}
            <div className="w-full h-3 bg-black/30 backdrop-blur-xs rounded-full overflow-hidden p-0.5 border border-white/20">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(progressPercent, 6)}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }}
                className="h-full bg-linear-to-r from-[#ffba4b] via-[#ffa91f] to-emerald-400 rounded-full relative shadow-sm"
              >
                <div className="absolute inset-0 bg-white/25 animate-pulse rounded-full" />
              </motion.div>
            </div>

            {/* Next Checkpoint Hint & Direct Action */}
            <div className="bg-black/25 backdrop-blur-md rounded-2xl p-2.5 border border-white/15 flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-[#ffba4b] text-[#1b1b1b] flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                  {nextCheckpoint.oddNumber}
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-amber-200 font-bold uppercase tracking-wider block">
                    Prochaine Balise ODD
                  </span>
                  <span className="text-xs font-black text-white truncate block">
                    ODD {nextCheckpoint.oddNumber} : {nextCheckpoint.title}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigateTab('map')}
                className="shrink-0 bg-white hover:bg-slate-100 text-[#004e7c] font-black text-[11px] px-2.5 py-1.5 rounded-xl flex items-center space-x-1 shadow-xs transition-colors cursor-pointer"
              >
                <Navigation className="w-3 h-3 text-[#00875a]" />
                <span>Carte</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 📊 KPI STATS WIDGETS WITH POLISHED DESIGN */}
      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {/* Points XP */}
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#006097] transition-all text-center space-y-0.5">
          <div className="w-7 h-7 mx-auto rounded-xl bg-sky-50 text-[#006097] flex items-center justify-center mb-1">
            <Flame className="w-4 h-4 text-[#006097]" />
          </div>
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Expérience</span>
          <span className="text-xl sm:text-2xl font-black text-[#006097] block">
            <AnimatedCounter value={participant.xp} /> <span className="text-xs text-slate-500 font-bold">XP</span>
          </span>
          <span className="text-[9px] text-[#00875a] font-bold block">+150 par balise</span>
        </StaggerItem>

        {/* Classement */}
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-emerald-500 transition-all text-center space-y-0.5">
          <div className="w-7 h-7 mx-auto rounded-xl bg-emerald-50 text-[#00875a] flex items-center justify-center mb-1">
            <Trophy className="w-4 h-4 text-[#00875a]" />
          </div>
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Podium</span>
          <span className="text-xl sm:text-2xl font-black text-[#00875a] block">8e</span>
          <span className="text-[9px] text-slate-500 font-semibold block">Top 10 Régional</span>
        </StaggerItem>

        {/* Checkpoints ODD */}
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-rose-500 transition-all text-center space-y-0.5">
          <div className="w-7 h-7 mx-auto rounded-xl bg-rose-50 text-[#ba0030] flex items-center justify-center mb-1">
            <CheckCircle2 className="w-4 h-4 text-[#ba0030]" />
          </div>
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Balises ODD</span>
          <span className="text-xl sm:text-2xl font-black text-[#ba0030] block">
            <AnimatedCounter value={completedCount} /> / {totalCheckpoints}
          </span>
          <span className="text-[9px] text-slate-500 font-semibold block">{progressPercent}% accompli</span>
        </StaggerItem>

        {/* Quiz SSR & VBG */}
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-amber-500 transition-all text-center space-y-0.5">
          <div className="w-7 h-7 mx-auto rounded-xl bg-amber-50 text-[#e07a00] flex items-center justify-center mb-1">
            <Sparkles className="w-4 h-4 text-[#e07a00]" />
          </div>
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Quiz Santé</span>
          <span className="text-xl sm:text-2xl font-black text-[#e07a00] block">
            <AnimatedCounter value={completedQuizCount} /> / 8
          </span>
          <span className="text-[9px] text-slate-500 font-semibold block">SSR • VBG 116</span>
        </StaggerItem>
      </StaggerContainer>

      {/* 📱 QUICK PROFILE MODAL */}
      <AnimatePresence>
        {showQuickProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl border border-slate-200 overflow-hidden relative"
            >
              <button
                onClick={() => setShowQuickProfileModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-2 pt-2">
                <div className="relative inline-block">
                  <img
                    src={participant.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'}
                    alt={participant.fullName}
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-[#006097] shadow-lg mx-auto"
                  />
                  <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border-2 border-white">
                    Actif
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900">{participant.fullName}</h3>
                  <p className="text-xs font-mono font-bold text-[#006097]">ID: {participant.idCode}</p>
                </div>

                <div className="inline-flex items-center space-x-1.5 bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-700">
                  <span>🇸🇳 {teamName}</span>
                  <span>•</span>
                  <span>{participant.region}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200/80 text-center">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Total Points</span>
                  <span className="text-base font-black text-[#006097]">{participant.xp} XP</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Balises ODD</span>
                  <span className="text-base font-black text-emerald-600">{completedCount} / 17</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setShowQuickProfileModal(false);
                    onNavigateTab('profile');
                  }}
                  className="w-full bg-[#006097] hover:bg-[#007abd] text-white font-black py-2.5 rounded-2xl text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Modifier mon Profil & Avatar</span>
                </button>

                <button
                  onClick={() => {
                    setShowQuickProfileModal(false);
                    onNavigateTab('passport');
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-2.5 rounded-2xl text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>Voir Passeport & Certificat Officiel</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🏷️ PERSONALIZED BADGE QR CODE MODAL */}
      <BadgeQRModal
        isOpen={showQuickQrModal}
        onClose={() => setShowQuickQrModal(false)}
        participant={participant}
        onNavigateToPassport={() => {
          setShowQuickQrModal(false);
          onNavigateTab('passport');
        }}
      />

      {/* 🔔 NOTIFICATIONS MODAL */}
      <AnimatePresence>
        {showNotificationsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#006097] flex items-center justify-center">
                    <Bell className="w-4 h-4 text-[#006097]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">Centre de Notifications</h3>
                    <p className="text-[10px] text-slate-500 font-semibold">Mises à jour de la randonnée en direct</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowNotificationsModal(false)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {notificationsList.map((notif) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200/90 rounded-2xl space-y-1 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-slate-900 flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#006097]" />
                        <span>{notif.title}</span>
                      </h4>
                      <span className="text-[9px] text-slate-500 font-semibold">{notif.date}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 pl-3 leading-relaxed">{notif.body}</p>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNotificationsModal(false)}
                className="w-full bg-[#006097] hover:bg-[#007abd] text-white font-black py-2.5 rounded-2xl text-xs cursor-pointer shadow-sm transition-colors"
              >
                Tout marquer comme lu
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
