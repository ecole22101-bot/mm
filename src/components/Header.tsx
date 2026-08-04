import React, { useState, useEffect } from 'react';
import { Trophy, Download, LogOut, ShieldCheck, Zap, UserCheck, Shield, Sparkles, Menu, X, Compass, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OfflineIndicator } from '../features/offline/components/OfflineIndicator';
import { AnimatedCounter } from './motion-ui/AnimatedCounter';
import { UserRole } from './RoleSwitcher';

interface HeaderProps {
  xp: number;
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

  const visitorNavLinks = [
    { id: 'visitor', label: 'Espace Visiteur' },
    { id: 'onboarding', label: 'Guide & Onboarding', isHighlight: true },
    { id: 'map', label: 'Parcours Map' },
    { id: 'catalog', label: '17 ODD' },
    { id: 'leaderboard', label: 'Podium' },
    { id: 'register', label: 'Inscription' },
    { id: 'login', label: 'Connexion' },
  ];

  const participantNavLinks = [
    { id: 'dashboard', label: 'Tableau de bord' },
    { id: 'map', label: 'Carte' },
    { id: 'scan', label: 'Scan' },
    { id: 'quiz', label: 'Olympiades' },
    { id: 'passport', label: 'Passeport' },
    { id: 'challenges', label: 'Défis' },
    { id: 'resources', label: 'Ressources' },
    { id: 'leaderboard', label: 'Podium' },
    { id: 'onboarding', label: 'Guide Onboarding' },
    { id: 'settings', label: 'Paramètres' },
  ];

  const volunteerNavLinks = [
    { id: 'volunteer', label: 'Émargement & Terrain' },
    { id: 'scan', label: 'Scan QR Badge' },
    { id: 'map', label: 'Carte Parcours' },
    { id: 'onboarding', label: 'Guide' },
  ];

  const eventAdminNavLinks = [
    { id: 'admin', label: 'Dashboard Événement' },
    { id: 'volunteer', label: 'Espace Terrain / Bénévole' },
    { id: 'leaderboard', label: 'Classement Général' },
    { id: 'onboarding', label: 'Guide' },
  ];

  const superAdminNavLinks = [
    { id: 'super_admin', label: 'Super Admin Système' },
    { id: 'admin', label: 'Dashboard Événement' },
    { id: 'volunteer', label: 'Espace Terrain' },
    { id: 'onboarding', label: 'Guide' },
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

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e2e2e2] shadow-xs">
      {/* Olympic 5-color accent bar top */}
      <div className="olympic-gradient-bar" />

      <div className="max-w-6xl mx-auto px-3.5 sm:px-4 py-2.5 flex items-center justify-between">
        {/* Brand logo & title */}
        <button
          onClick={() => {
            if (currentRole === 'super_admin') onTabChange('super_admin');
            else if (currentRole === 'event_admin') onTabChange('admin');
            else if (currentRole === 'volunteer') onTabChange('volunteer');
            else if (currentRole === 'visitor') onTabChange('visitor');
            else onTabChange('dashboard');
          }}
          className="flex items-center space-x-2 text-left group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[#006097] text-white flex items-center justify-center font-bold shadow-xs group-hover:scale-105 transition-transform">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-[#006097] block leading-none">
              UNFPA <span className="text-[#1b1b1b]">Connect</span>
            </span>
            <span className="text-[10px] text-[#404851] font-medium tracking-wide uppercase block">
              {currentRole === 'super_admin'
                ? 'Console Super Administrateur'
                : currentRole === 'event_admin'
                ? 'Gestionnaire Événementiel'
                : currentRole === 'volunteer'
                ? 'Espace Bénévole Terrain'
                : 'Plateforme Événementielle Jeunesse'}
            </span>
          </div>
        </button>

        {/* Desktop / Tablet Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 bg-[#f3f3f3] p-1 rounded-2xl border border-[#e2e2e2]">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <motion.button
                key={link.id}
                onClick={() => onTabChange(link.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#404851] hover:text-[#1b1b1b]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="desktopActiveTabPill"
                    className="absolute inset-0 bg-[#006097] rounded-xl shadow-xs -z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center space-x-1">
                  {link.id === 'onboarding' && <Sparkles className="w-3 h-3 text-[#ffba4b]" />}
                  <span>{link.label}</span>
                </span>
              </motion.button>
            );
          })}
        </nav>

        {/* Action Controls & Role/XP badge */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Quick Guide Pill for Visitor Mode */}
          {currentRole === 'visitor' && activeTab !== 'onboarding' && (
            <button
              onClick={() => onTabChange('onboarding')}
              className="hidden xs:inline-flex items-center space-x-1 bg-[#ffba4b]/20 hover:bg-[#ffba4b]/30 text-[#8c5200] border border-[#ffba4b]/40 px-2.5 py-1 rounded-full text-xs font-black transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#ffba4b]" />
              <span>Guide</span>
            </button>
          )}

          {/* PWA Install Button if available */}
          {isInstallable && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleInstallClick}
              className="hidden sm:flex items-center space-x-1 bg-[#ba0030] text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-xs hover:bg-[#df2745] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Installer PWA</span>
            </motion.button>
          )}

          {/* Network status toggle pill */}
          <OfflineIndicator
            isOnline={isOnline}
            isSimulatedOffline={isSimulatedOffline}
            onToggleSimulatedOffline={onToggleSimulatedOffline}
            pendingCount={pendingSyncCount}
          />

          {/* Role Badge or XP Badge */}
          {currentRole === 'participant' && (
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="bg-[#e6f3fa] border border-[#006097]/20 text-[#006097] px-3 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1 shadow-xs"
            >
              <Sparkles className="w-3 h-3 text-[#ffba4b] fill-current" />
              <AnimatedCounter value={xp} className="font-extrabold" />
              <span className="text-[10px] font-bold text-[#007abd]">XP</span>
            </motion.div>
          )}

          {currentRole === 'super_admin' && (
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="bg-purple-100 border border-purple-300 text-purple-900 px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1 shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 text-purple-600" />
              <span className="hidden sm:inline">Super Admin</span>
            </motion.div>
          )}

          {currentRole === 'event_admin' && (
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="bg-amber-100 border border-amber-300 text-amber-900 px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1 shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden sm:inline">Admin</span>
            </motion.div>
          )}

          {currentRole === 'volunteer' && (
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="bg-emerald-100 border border-emerald-300 text-emerald-900 px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1 shadow-xs"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Bénévole</span>
            </motion.div>
          )}

          {/* Déconnexion / Logout button if logged in as non-visitor */}
          {currentRole !== 'visitor' && onLogout && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLogout}
              title="Se déconnecter"
              className="bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white px-2.5 py-1 rounded-full text-xs font-bold transition-all flex items-center space-x-1 shadow-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </motion.button>
          )}

          {/* Mobile Menu Hamburger Toggle (Visible on screens < lg) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-xl text-[#404851] hover:text-[#006097] hover:bg-slate-100 transition-colors border border-slate-200 cursor-pointer"
            aria-label="Ouvrir le menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 shadow-lg overflow-hidden"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-black text-left flex items-center space-x-2 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#006097] text-white shadow-sm'
                        : link.id === 'onboarding'
                        ? 'bg-[#ffba4b]/15 text-[#8c5200] border border-[#ffba4b]/40 hover:bg-[#ffba4b]/25'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                    }`}
                  >
                    {link.id === 'onboarding' ? (
                      <Sparkles className="w-4 h-4 text-[#ffba4b] shrink-0" />
                    ) : (
                      <Compass className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">{link.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

