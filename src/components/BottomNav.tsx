import React from 'react';
import { Home, QrCode, Map, Trophy, UserCheck, ShieldCheck, Sparkles, LayoutDashboard, Award, Settings, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from './RoleSwitcher';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentRole: UserRole;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, currentRole }) => {
  if (currentRole === 'visitor') return null;
  const visitorItems = [
    { id: 'visitor', label: 'Visiteur', icon: Home },
    { id: 'map', label: 'Parcours', icon: Map },
    { id: 'leaderboard', label: 'Podium', icon: Trophy },
    { id: 'register', label: 'Inscription', icon: UserCheck },
  ];

  const participantItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scan', label: 'Scan', icon: QrCode },
    { id: 'map', label: 'Carte', icon: Map },
    { id: 'quiz', label: 'Quiz', icon: Sparkles },
    { id: 'passport', label: 'Passeport', icon: Award },
  ];

  const volunteerItems = [
    { id: 'volunteer', label: 'Bénévole', icon: UserCheck },
    { id: 'scan', label: 'Scan QR', icon: QrCode },
    { id: 'map', label: 'Carte GPS', icon: Map },
  ];

  const eventAdminItems = [
    { id: 'admin', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'volunteer', label: 'Émargement', icon: UserCheck },
    { id: 'leaderboard', label: 'Classement', icon: Trophy },
  ];

  const superAdminItems = [
    { id: 'super_admin', label: 'Super Admin', icon: Zap },
    { id: 'admin', label: 'Event Admin', icon: LayoutDashboard },
    { id: 'volunteer', label: 'Émargement', icon: UserCheck },
  ];

  let navItems = participantItems;
  if (currentRole === 'visitor') navItems = visitorItems;
  else if (currentRole === 'volunteer') navItems = volunteerItems;
  else if (currentRole === 'event_admin') navItems = eventAdminItems;
  else if (currentRole === 'super_admin') navItems = superAdminItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#e2e2e2] safe-pb shadow-lg md:hidden">
      <div className="max-w-md mx-auto px-2 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              whileTap={{ scale: 0.9 }}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-colors ${
                isActive ? 'text-[#006097] font-extrabold' : 'text-[#707882] hover:text-[#006097]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-[#e6f3fa] rounded-xl -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'scale-110 text-[#006097]' : ''}`} />
              <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
