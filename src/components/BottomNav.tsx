import React from 'react';
import {
  QrCode,
  Map,
  Sparkles,
  LayoutDashboard,
  Award,
  UserCheck,
  Trophy,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from './RoleSwitcher';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentRole: UserRole;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  isCenter?: boolean;
  badge?: string;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, currentRole }) => {
  if (currentRole === 'visitor') return null;

  const participantItems: NavItem[] = [
    { id: 'dashboard', label: 'Accueil', icon: LayoutDashboard },
    { id: 'map', label: 'Carte', icon: Map },
    { id: 'scan', label: 'Scanner', icon: QrCode, isCenter: true, badge: '+XP' },
    { id: 'quiz', label: 'Quiz', icon: Sparkles },
    { id: 'passport', label: 'Passeport', icon: Award },
  ];

  const volunteerItems: NavItem[] = [
    { id: 'volunteer', label: 'Émargement', icon: UserCheck },
    { id: 'scan', label: 'Scanner QR', icon: QrCode, isCenter: true },
    { id: 'map', label: 'Carte GPS', icon: Map },
  ];

  const eventAdminItems: NavItem[] = [
    { id: 'admin', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'volunteer', label: 'Terrain', icon: UserCheck, isCenter: true },
    { id: 'leaderboard', label: 'Podium', icon: Trophy },
  ];

  const superAdminItems: NavItem[] = [
    { id: 'super_admin', label: 'Console', icon: Zap },
    { id: 'admin', label: 'Événement', icon: LayoutDashboard, isCenter: true },
    { id: 'volunteer', label: 'Terrain', icon: UserCheck },
  ];

  let navItems = participantItems;
  if (currentRole === 'volunteer') navItems = volunteerItems;
  else if (currentRole === 'event_admin') navItems = eventAdminItems;
  else if (currentRole === 'super_admin') navItems = superAdminItems;

  return (
    <div className="fixed bottom-3 inset-x-3 max-w-lg mx-auto z-40 md:hidden pointer-events-none">
      {/* Floating Island Dock Container */}
      <nav
        className="pointer-events-auto bg-white/92 backdrop-blur-2xl border border-white/90 shadow-[0_12px_40px_-6px_rgba(0,60,120,0.18),0_2px_10px_rgba(0,0,0,0.04)] rounded-[26px] px-2.5 py-1.5 safe-pb"
        aria-label="Navigation principale"
      >
        <div className="flex items-center justify-between relative">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            if (item.isCenter) {
              return (
                <div key={item.id} className="relative flex flex-col items-center -mt-6 px-1 z-10">
                  <motion.button
                    onClick={() => onTabChange(item.id)}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative cursor-pointer group flex flex-col items-center focus:outline-none"
                    aria-label={item.label}
                  >
                    {/* Ambient Glow Aura */}
                    <div
                      className={`absolute -inset-1 rounded-2xl blur-md transition-all duration-300 ${
                        isActive
                          ? 'bg-linear-to-tr from-[#ffba4b] to-[#ba0030] opacity-80 animate-pulse'
                          : 'bg-linear-to-tr from-[#006097] via-[#00875a] to-[#006097] opacity-45 group-hover:opacity-75 group-hover:blur-lg'
                      }`}
                    />

                    {/* Central Elevated FAB */}
                    <div
                      className={`relative w-13 h-13 rounded-2xl flex items-center justify-center border-2 border-white shadow-[0_8px_20px_-3px_rgba(0,96,151,0.45)] transition-all duration-300 ${
                        isActive
                          ? 'bg-linear-to-tr from-[#ffba4b] via-[#f59e0b] to-[#d97706] text-white ring-2 ring-amber-300'
                          : 'bg-linear-to-tr from-[#006097] via-[#007abd] to-[#00875a] text-white group-hover:brightness-105'
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2] drop-shadow-xs transition-transform duration-200 group-hover:scale-110" />

                      {/* XP / Action Badge */}
                      {item.badge && (
                        <span className="absolute -top-1.5 -right-1.5 bg-[#ba0030] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full border-2 border-white shadow-xs">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Label below the central button */}
                    <span
                      className={`text-[10px] mt-1 font-black tracking-tight transition-colors ${
                        isActive ? 'text-amber-700 font-black' : 'text-[#006097] group-hover:text-[#004e7c]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.button>
                </div>
              );
            }

            return (
              <motion.button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                className={`relative flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all cursor-pointer ${
                  isActive ? 'text-[#006097]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {/* Active Indicator Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="bottomNavActivePill"
                    className="absolute inset-x-1 inset-y-0.5 bg-gradient-to-b from-[#e0f2fe]/90 to-[#bae6fd]/40 rounded-xl -z-10 border border-sky-200/70 shadow-2xs"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}

                <div className="relative flex flex-col items-center">
                  <Icon
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#006097] scale-105 stroke-[2.4]'
                        : 'text-slate-500 stroke-[1.8] hover:text-slate-700'
                    }`}
                  />
                </div>

                <span
                  className={`text-[10.5px] mt-1 tracking-tight leading-none truncate max-w-full ${
                    isActive ? 'font-black text-[#006097]' : 'font-semibold text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
