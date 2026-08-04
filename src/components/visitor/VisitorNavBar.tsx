import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Calendar,
  Map as MapIcon,
  BarChart3,
  Newspaper,
  Phone,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export type VisitorTabType = 'home' | 'infos' | 'parcours' | 'stats' | 'news' | 'contact';

export interface VisitorNavItem {
  id: VisitorTabType;
  label: string;
  shortLabel?: string;
  icon: React.ElementType;
  tag?: string;
  badgeColor?: string;
  accentColor: string;
  gradient: string;
}

export const VISITOR_NAV_ITEMS: VisitorNavItem[] = [
  {
    id: 'home',
    label: 'Découvrir',
    shortLabel: 'Découvrir',
    icon: Compass,
    tag: 'Accueil',
    accentColor: '#006097',
    gradient: 'from-[#006097] via-[#007abd] to-[#00875a]',
  },
  {
    id: 'infos',
    label: 'Infos & FAQ',
    shortLabel: 'Infos',
    icon: Calendar,
    tag: 'Guide',
    accentColor: '#00875a',
    gradient: 'from-[#00875a] via-[#00a870] to-[#006097]',
  },
  {
    id: 'parcours',
    label: 'Parcours 17 ODD',
    shortLabel: 'Parcours',
    icon: MapIcon,
    tag: '17 km',
    badgeColor: 'bg-[#ffba4b] text-[#1b1b1b]',
    accentColor: '#e07a00',
    gradient: 'from-[#e07a00] via-[#ff9800] to-[#ba0030]',
  },
  {
    id: 'stats',
    label: 'Stats & Podiums',
    shortLabel: 'Podiums',
    icon: BarChart3,
    tag: 'Live',
    badgeColor: 'bg-rose-500 text-white animate-pulse',
    accentColor: '#ba0030',
    gradient: 'from-[#ba0030] via-[#e11d48] to-[#006097]',
  },
  {
    id: 'news',
    label: 'Actu & Galerie',
    shortLabel: 'Actus',
    icon: Newspaper,
    tag: 'Photos',
    accentColor: '#7c3aed',
    gradient: 'from-[#7c3aed] via-[#9333ea] to-[#00875a]',
  },
  {
    id: 'contact',
    label: 'Contact & Urgence',
    shortLabel: 'Contact',
    icon: Phone,
    tag: '116',
    badgeColor: 'bg-emerald-500 text-white',
    accentColor: '#00875a',
    gradient: 'from-[#00875a] via-[#0284c7] to-[#006097]',
  },
];

interface VisitorNavBarProps {
  activeTab: VisitorTabType;
  onTabChange: (tab: VisitorTabType) => void;
}

export const VisitorNavBar: React.FC<VisitorNavBarProps> = ({ activeTab, onTabChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  // Scroll active tab into view smoothly on mobile/narrow screens
  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    if (activeEl && containerRef.current) {
      const container = containerRef.current;
      const scrollLeft =
        activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;
      container.scrollTo({ left: Math.max(0, scrollLeft), behavior: 'smooth' });
    }
  }, [activeTab]);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -180, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 180, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group w-full">
      {/* Outer Glow Container */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-[#e2e2e2] shadow-xs p-1.5 transition-shadow hover:shadow-md relative">
        
        {/* Left subtle scroll arrow for desktop / overflow */}
        <button
          onClick={scrollLeft}
          className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 w-7 h-7 bg-white text-[#404851] hover:text-[#006097] border border-[#e2e2e2] rounded-full shadow-md items-center justify-center z-20 transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          aria-label="Défiler vers la gauche"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Right subtle scroll arrow for desktop / overflow */}
        <button
          onClick={scrollRight}
          className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 w-7 h-7 bg-white text-[#404851] hover:text-[#006097] border border-[#e2e2e2] rounded-full shadow-md items-center justify-center z-20 transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          aria-label="Défiler vers la droite"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Scrollable Tabs Track */}
        <div
          ref={containerRef}
          className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-0.5 px-0.5 scroll-smooth"
        >
          {VISITOR_NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el;
                }}
                onClick={() => onTabChange(item.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className={`relative px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-200 flex items-center space-x-2 shrink-0 cursor-pointer select-none outline-none ${
                  isActive
                    ? 'text-white'
                    : 'text-[#404851] hover:text-[#1b1b1b] hover:bg-slate-100/70'
                }`}
                aria-selected={isActive}
                role="tab"
              >
                {/* Fluid Gliding Background Capsule for Active Tab */}
                {isActive && (
                  <motion.div
                    layoutId="visitorActiveTabCapsule"
                    className={`absolute inset-0 rounded-xl sm:rounded-2xl bg-linear-to-r ${item.gradient} shadow-md`}
                    transition={{
                      type: 'spring',
                      stiffness: 450,
                      damping: 32,
                    }}
                  >
                    {/* Subtle top light highlight for gloss */}
                    <div className="absolute inset-x-2 top-0 h-px bg-white/40 rounded-full" />
                  </motion.div>
                )}

                {/* Tab Icon with Micro-Animation */}
                <span className="relative z-10 flex items-center justify-center">
                  <motion.div
                    animate={
                      isActive
                        ? { scale: [1, 1.15, 1], rotate: item.id === 'home' ? [0, -10, 10, 0] : 0 }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={{ duration: 0.4 }}
                  >
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-white' : 'text-[#006097]'
                      }`}
                    />
                  </motion.div>
                </span>

                {/* Tab Label */}
                <span className="relative z-10 tracking-tight font-extrabold">
                  {item.label}
                </span>

                {/* Optional Mini Badge (e.g. 17 km, 116, Live) */}
                {item.tag && (
                  <span
                    className={`relative z-10 text-[9px] font-black uppercase px-1.5 py-0.2 rounded-md tracking-wider transition-all ${
                      isActive
                        ? 'bg-white/25 text-white border border-white/30'
                        : item.badgeColor || 'bg-slate-100 text-[#707882] border border-slate-200'
                    }`}
                  >
                    {item.tag}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
