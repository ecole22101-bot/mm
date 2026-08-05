import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Download,
  LogOut,
  ShieldCheck,
  Zap,
  UserCheck,
  Sparkles,
  Menu,
  X,
  Compass,
  MapPin,
  Layers,
  UserPlus,
  LogIn,
  LayoutDashboard,
  QrCode,
  Award,
  BookOpen,
  Flame,
  Settings,
  ChevronRight,
  FileCheck,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OfflineIndicator } from '../features/offline/components/OfflineIndicator';
import { UserRole } from './RoleSwitcher';
import { ParticipantRecord } from '../offline/database';

export interface NavItemConfig {
  id: string;
  label: string;
  subLabel?: string;
  icon: React.ElementType;
  isHighlight?: boolean;
  tag?: string;
  badgeColor?: string;
  accentColor: string;
  gradient: string;
}

interface HeaderProps {
  xp: number;
  participant?: ParticipantRecord;
  isOnline: boolean;
  isSimulatedOffline: boolean;
  onToggleSimulatedOffline: () => void;
  pendingSyncCount: number;
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentRole: UserRole;
  onLogout?: () => void;
  onOpenAIChat?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  xp,
  participant,
  isOnline,
  isSimulatedOffline,
  onToggleSimulatedOffline,
  pendingSyncCount,
  activeTab,
  onTabChange,
  currentRole,
  onLogout,
  onOpenAIChat,
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstallable(false);
    }
    setDeferredPrompt(null);
  };

  const visitorNavLinks: NavItemConfig[] = [
    {
      id: 'visitor',
      label: 'Espace Visiteur',
      subLabel: 'Accueil & Présentation',
      icon: Compass,
      accentColor: '#006097',
      gradient: 'from-[#006097] via-[#007abd] to-[#00875a]',
    },
    {
      id: 'onboarding',
      label: 'Guide & Onboarding',
      subLabel: 'Démo interactive & Tutos',
      icon: Sparkles,
      isHighlight: true,
      tag: 'Guide',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] via-[#f59e0b] to-[#d97706]',
    },
    {
      id: 'map',
      label: 'Parcours Map',
      subLabel: '17 km interactifs & Balises',
      icon: MapPin,
      tag: '17 km',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      accentColor: '#00875a',
      gradient: 'from-[#00875a] via-[#059669] to-[#006097]',
    },
    {
      id: 'catalog',
      label: '17 ODD',
      subLabel: 'Défis & Objectifs Mondiaux',
      icon: Layers,
      tag: 'UNFPA',
      badgeColor: 'bg-blue-100 text-[#006097] border-blue-200',
      accentColor: '#0284c7',
      gradient: 'from-[#0284c7] via-[#006097] to-[#1e3a8a]',
    },
    {
      id: 'leaderboard',
      label: 'Podium',
      subLabel: 'Scores & Top Marcheurs',
      icon: Trophy,
      tag: 'Live',
      badgeColor: 'bg-rose-100 text-rose-700 border-rose-200',
      accentColor: '#ba0030',
      gradient: 'from-[#ba0030] via-[#e11d48] to-[#006097]',
    },
    {
      id: 'register',
      label: 'Inscription',
      subLabel: 'Créer mon dossard digital',
      icon: UserPlus,
      tag: 'Gratuit',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      accentColor: '#00875a',
      gradient: 'from-[#00875a] via-[#00a870] to-[#006097]',
    },
    {
      id: 'login',
      label: 'Connexion',
      subLabel: 'Accéder à mon espace',
      icon: LogIn,
      accentColor: '#475569',
      gradient: 'from-slate-700 via-slate-800 to-slate-900',
    },
  ];

  const participantNavLinks: NavItemConfig[] = [
    {
      id: 'dashboard',
      label: 'Tableau de bord',
      subLabel: 'Ma progression & XP',
      icon: LayoutDashboard,
      accentColor: '#006097',
      gradient: 'from-[#006097] to-[#00875a]',
    },
    {
      id: 'profile',
      label: 'Mon Profil & Badge',
      subLabel: 'QR émargement & Dossard',
      icon: User,
      accentColor: '#006097',
      gradient: 'from-[#006097] to-[#0284c7]',
    },
    {
      id: 'map',
      label: 'Carte du Parcours',
      subLabel: 'GPS & Balises 17 ODD',
      icon: MapPin,
      tag: 'GPS',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      accentColor: '#00875a',
      gradient: 'from-[#00875a] to-[#059669]',
    },
    {
      id: 'scan',
      label: 'Scanner QR Code',
      subLabel: 'Valider une balise',
      icon: QrCode,
      tag: '+XP',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] to-[#d97706]',
    },
    {
      id: 'quiz',
      label: 'Olympiades ODD',
      subLabel: 'Quiz & Mini-jeux',
      icon: Award,
      accentColor: '#ba0030',
      gradient: 'from-[#ba0030] to-[#e11d48]',
    },
    {
      id: 'passport',
      label: 'Passeport Digital',
      subLabel: 'Badges & Diplôme',
      icon: FileCheck,
      accentColor: '#7c3aed',
      gradient: 'from-[#7c3aed] to-[#9333ea]',
    },
    {
      id: 'challenges',
      label: 'Défis & Missions',
      subLabel: 'Actions éco-citoyennes',
      icon: Flame,
      tag: 'Bonus',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
      accentColor: '#ea580c',
      gradient: 'from-[#ea580c] to-[#c2410c]',
    },
    {
      id: 'resources',
      label: 'Ressources & Guides',
      subLabel: 'Fiches et fiches ODD',
      icon: BookOpen,
      accentColor: '#0284c7',
      gradient: 'from-[#0284c7] to-[#0369a1]',
    },
    {
      id: 'leaderboard',
      label: 'Podium & Classement',
      subLabel: 'Top marcheurs en direct',
      icon: Trophy,
      tag: 'Live',
      badgeColor: 'bg-rose-100 text-rose-700 border-rose-200',
      accentColor: '#ba0030',
      gradient: 'from-[#ba0030] to-[#e11d48]',
    },
    {
      id: 'onboarding',
      label: 'Guide & Replay',
      subLabel: 'Revoir le tutoriel',
      icon: Sparkles,
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] to-[#d97706]',
    },
    {
      id: 'settings',
      label: 'Paramètres',
      subLabel: 'Profil & Préférences',
      icon: Settings,
      accentColor: '#64748b',
      gradient: 'from-slate-600 to-slate-800',
    },
  ];

  const volunteerNavLinks: NavItemConfig[] = [
    {
      id: 'volunteer',
      label: 'Émargement Terrain',
      subLabel: 'Point de contrôle actif',
      icon: UserCheck,
      tag: 'Staff',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      accentColor: '#00875a',
      gradient: 'from-[#00875a] to-[#059669]',
    },
    {
      id: 'scan',
      label: 'Scan QR Badge',
      subLabel: 'Valider les coureurs',
      icon: QrCode,
      tag: 'Scan',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] to-[#d97706]',
    },
    {
      id: 'map',
      label: 'Carte Parcours',
      subLabel: 'Postes & Itinéraires',
      icon: MapPin,
      accentColor: '#006097',
      gradient: 'from-[#006097] to-[#0284c7]',
    },
    {
      id: 'onboarding',
      label: 'Guide Bénévole',
      subLabel: 'Consignes & Protocoles',
      icon: BookOpen,
      accentColor: '#7c3aed',
      gradient: 'from-[#7c3aed] to-[#9333ea]',
    },
  ];

  const eventAdminNavLinks: NavItemConfig[] = [
    {
      id: 'admin',
      label: 'Dashboard Événement',
      subLabel: 'Supervision & Flux live',
      icon: ShieldCheck,
      tag: 'Admin',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] to-[#d97706]',
    },
    {
      id: 'volunteer',
      label: 'Espace Terrain',
      subLabel: 'Gestion des bénévoles',
      icon: UserCheck,
      accentColor: '#00875a',
      gradient: 'from-[#00875a] to-[#059669]',
    },
    {
      id: 'leaderboard',
      label: 'Classement Général',
      subLabel: 'Validation des scores',
      icon: Trophy,
      accentColor: '#ba0030',
      gradient: 'from-[#ba0030] to-[#e11d48]',
    },
    {
      id: 'onboarding',
      label: 'Guide Administrateur',
      subLabel: 'Documentation & Règles',
      icon: BookOpen,
      accentColor: '#006097',
      gradient: 'from-[#006097] to-[#0284c7]',
    },
  ];

  const superAdminNavLinks: NavItemConfig[] = [
    {
      id: 'super_admin',
      label: 'Super Admin Système',
      subLabel: 'Paramètres BDD & Sécurité',
      icon: Zap,
      tag: 'Root',
      badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
      accentColor: '#7c3aed',
      gradient: 'from-[#7c3aed] to-[#9333ea]',
    },
    {
      id: 'admin',
      label: 'Dashboard Événement',
      subLabel: 'Supervision générale',
      icon: ShieldCheck,
      accentColor: '#d97706',
      gradient: 'from-[#ffba4b] to-[#d97706]',
    },
    {
      id: 'volunteer',
      label: 'Espace Terrain',
      subLabel: 'Postes bénévoles',
      icon: UserCheck,
      accentColor: '#00875a',
      gradient: 'from-[#00875a] to-[#059669]',
    },
    {
      id: 'onboarding',
      label: 'Guide Système',
      subLabel: 'Protocoles avancés',
      icon: BookOpen,
      accentColor: '#006097',
      gradient: 'from-[#006097] to-[#0284c7]',
    },
  ];

  let navLinks = participantNavLinks;
  if (currentRole === 'visitor') navLinks = visitorNavLinks;
  else if (currentRole === 'volunteer') navLinks = volunteerNavLinks;
  else if (currentRole === 'event_admin') navLinks = eventAdminNavLinks;
  else if (currentRole === 'super_admin') navLinks = superAdminNavLinks;

  const handleNavClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMobileMenuOpen(false);
  };

  const getRoleBadgeInfo = () => {
    switch (currentRole) {
      case 'super_admin':
        return { label: 'Super Admin', bg: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'event_admin':
        return { label: 'Admin Événement', bg: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'volunteer':
        return { label: 'Bénévole Terrain', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'participant':
        return { label: 'Participant Connecté', bg: 'bg-blue-50 text-[#006097] border-blue-200' };
      default:
        return { label: 'Mode Visiteur', bg: 'bg-sky-50 text-[#006097] border-sky-200' };
    }
  };

  const roleInfo = getRoleBadgeInfo();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e2e2e2] shadow-xs">
      {/* Olympic 5-color accent bar top */}
      <div className="olympic-gradient-bar" />

      <div className="max-w-6xl mx-auto px-3.5 sm:px-4 py-2 flex items-center justify-between">
        {/* Brand logo & title */}
        <button
          onClick={() => {
            if (currentRole === 'super_admin') onTabChange('super_admin');
            else if (currentRole === 'event_admin') onTabChange('admin');
            else if (currentRole === 'volunteer') onTabChange('volunteer');
            else if (currentRole === 'visitor') onTabChange('visitor');
            else onTabChange('dashboard');
          }}
          className="flex items-center space-x-2.5 text-left group shrink-0 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#006097] to-[#00875a] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Trophy className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <span className="font-black text-base tracking-tight text-[#006097] block leading-none">
              UNFPA <span className="text-[#1b1b1b]">Connect</span>
            </span>
            <span className="text-[10px] text-[#55606e] font-semibold tracking-wider uppercase block mt-0.5">
              {currentRole === 'super_admin'
                ? 'Console Super Administrateur'
                : currentRole === 'event_admin'
                ? 'Gestionnaire Événementiel'
                : currentRole === 'volunteer'
                ? 'Espace Bénévole Terrain'
                : 'Plateforme Jeunesse • Dakar 2026'}
            </span>
          </div>
        </button>

        {/* Desktop / Tablet Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 bg-[#f1f5f9] p-1 rounded-2xl border border-[#e2e8f0]">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            const Icon = link.icon;
            return (
              <motion.button
                key={link.id}
                onClick={() => onTabChange(link.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isActive
                    ? 'text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#0f172a] hover:bg-white/60'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktopActiveTabPill"
                    className={`absolute inset-0 bg-linear-to-r ${link.gradient} rounded-xl shadow-xs -z-0`}
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center space-x-1.5">
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-white' : link.isHighlight ? 'text-amber-500' : 'text-[#006097]'
                    }`}
                  />
                  <span>{link.label}</span>
                  {link.tag && (
                    <span
                      className={`text-[9px] font-black px-1.5 py-0.2 rounded-md ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : link.badgeColor || 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {link.tag}
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </nav>

        {/* Action Controls & Mobile Responsive Header Items */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Quick Guide Pill for Visitor Mode */}
          {currentRole === 'visitor' && activeTab !== 'onboarding' && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onTabChange('onboarding')}
              className="hidden xs:inline-flex items-center space-x-1.5 bg-[#ffba4b]/15 hover:bg-[#ffba4b]/25 text-[#8c5200] border border-[#ffba4b]/40 px-2.5 py-1 rounded-full text-xs font-black transition-all cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
              <span>Guide</span>
            </motion.button>
          )}

          {/* PWA Install Button if available */}
          {isInstallable && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleInstallClick}
              className="hidden sm:flex items-center space-x-1 bg-[#ba0030] text-white px-2.5 py-1 rounded-full text-xs font-black shadow-xs hover:bg-[#df2745] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Installer</span>
            </motion.button>
          )}

          {/* Network status toggle pill */}
          <OfflineIndicator
            isOnline={isOnline}
            isSimulatedOffline={isSimulatedOffline}
            onToggleSimulatedOffline={onToggleSimulatedOffline}
            pendingCount={pendingSyncCount}
          />

          {/* Visitor quick CTA buttons on desktop */}
          {currentRole === 'visitor' && (
            <div className="hidden sm:flex items-center space-x-1.5">
              <button
                onClick={() => onTabChange('register')}
                className="bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-black px-3 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer"
              >
                S'inscrire
              </button>
              <button
                onClick={() => onTabChange('login')}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black px-3 py-1.5 rounded-full border border-slate-200 transition-colors cursor-pointer"
              >
                Connexion
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger Toggle (Visitors only) */}
          {currentRole === 'visitor' && (
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                isMobileMenuOpen
                  ? 'bg-[#006097] text-white border-[#006097] shadow-sm'
                  : 'bg-slate-50 text-[#334155] hover:text-[#006097] hover:bg-slate-100 border-slate-200'
              }`}
              aria-label="Ouvrir le menu de navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="lg:hidden bg-linear-to-b from-white via-slate-50/50 to-slate-100 border-t border-slate-200 px-3.5 sm:px-4 py-3.5 shadow-xl overflow-hidden"
          >
            {/* Top user profile header in drawer for Participant */}
            {currentRole === 'participant' ? (
              <div className="bg-linear-to-r from-[#004e7c] to-[#007a52] rounded-2xl p-3 text-white shadow-md mb-3 flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-0">
                  <img
                    src={
                      participant?.avatarUrl ||
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop'
                    }
                    alt="Avatar"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/80 shrink-0 shadow-xs"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-black text-xs sm:text-sm text-white truncate block">
                        {participant?.fullName || 'Participant EcoTrek'}
                      </span>
                      <span className="bg-white/20 text-white text-[9px] font-black px-1.5 py-0.2 rounded-md">
                        {participant?.region || 'Dakar'}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/80 font-mono mt-0.5">
                      {participant?.idCode || 'ODD-2026-00842'} • {xp} XP
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleNavClick('profile')}
                  className="bg-white/20 hover:bg-white/30 text-white text-xs font-black px-2.5 py-1.5 rounded-xl border border-white/30 shrink-0 transition-colors cursor-pointer"
                >
                  Mon Profil
                </button>
              </div>
            ) : (
              /* Top drawer status bar for other roles */
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-200/80">
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">
                    Menu Principal
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${roleInfo.bg}`}>
                    {roleInfo.label}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">
                  {navLinks.length} rubriques
                </span>
              </div>
            )}

            {/* Grid of Navigation Cards */}
            <motion.div
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.03, delayChildren: 0.01 },
                },
                exit: { opacity: 0, transition: { duration: 0.15 } },
              }}
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                const Icon = link.icon;

                return (
                  <motion.button
                    key={link.id}
                    variants={{
                      hidden: { opacity: 0, y: 10, scale: 0.97 },
                      show: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { type: 'spring', stiffness: 420, damping: 28 },
                      },
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleNavClick(link.id)}
                    className={`relative text-left p-2.5 rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-between group overflow-hidden border ${
                      isActive
                        ? 'bg-linear-to-r ' + link.gradient + ' text-white border-transparent shadow-md ring-2 ring-[#006097]/30'
                        : link.isHighlight
                        ? 'bg-amber-50/80 hover:bg-amber-100/80 text-amber-950 border-amber-200/80 shadow-2xs'
                        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200/90 hover:border-slate-300 shadow-2xs'
                    }`}
                  >
                    {/* Active gloss line highlight */}
                    {isActive && (
                      <div className="absolute top-0 inset-x-0 h-px bg-white/40" />
                    )}

                    <div className="flex items-center space-x-2.5 min-w-0 pr-1">
                      {/* Icon Capsule with specific accent styling */}
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-108 ${
                          isActive
                            ? 'bg-white/20 text-white shadow-2xs'
                            : link.isHighlight
                            ? 'bg-amber-100 text-amber-700 shadow-2xs'
                            : 'bg-slate-100 text-[#006097] group-hover:bg-[#006097]/10'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      {/* Text details without truncation */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-1.5">
                          <span
                            className={`text-xs font-black tracking-tight leading-tight block truncate ${
                              isActive ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {link.label}
                          </span>
                          {link.tag && (
                            <span
                              className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded-md tracking-wider shrink-0 ${
                                isActive
                                  ? 'bg-white/25 text-white border border-white/30'
                                  : link.badgeColor || 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}
                            >
                              {link.tag}
                            </span>
                          )}
                        </div>

                        {link.subLabel && (
                          <span
                            className={`text-[10px] block leading-tight font-medium mt-0.5 truncate ${
                              isActive ? 'text-white/80' : 'text-slate-500'
                            }`}
                          >
                            {link.subLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right interactive chevron/indicator */}
                    <div className="shrink-0 pl-1">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'text-slate-300 group-hover:text-[#006097] group-hover:translate-x-0.5'
                        }`}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Bottom Drawer Session Logout Button */}
            {currentRole !== 'visitor' && onLogout && (
              <div className="pt-3 mt-3 border-t border-slate-200/80">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-black py-2.5 px-4 rounded-2xl text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-2xs group"
                >
                  <LogOut className="w-4 h-4 text-red-500 group-hover:translate-x-0.5 transition-transform" />
                  <span>Se Déconnecter de la Session</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
