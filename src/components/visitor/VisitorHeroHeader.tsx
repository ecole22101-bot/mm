import React from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  ArrowRight,
  LogIn,
  UserPlus,
  Sparkles,
  ShieldCheck,
  Eye
} from 'lucide-react';

interface VisitorHeroHeaderProps {
  tagline: string;
  loginBtnText: string;
  registerBtnText: string;
  onNavigateToLogin: () => void;
  onNavigateToRegister: () => void;
  onNavigateToOnboarding?: () => void;
}

export const VisitorHeroHeader: React.FC<VisitorHeroHeaderProps> = ({
  tagline,
  loginBtnText,
  registerBtnText,
  onNavigateToLogin,
  onNavigateToRegister,
  onNavigateToOnboarding,
}) => {
  return (
    <div className="relative bg-linear-to-br from-[#004e7c] via-[#006097] to-[#00875a] rounded-3xl p-5 sm:p-7 text-white shadow-xl overflow-hidden border border-white/20">
      
      {/* 🌍 3D Animated Rotating Globe Watermark in Background */}
      <div className="absolute -right-12 -bottom-16 sm:-right-8 sm:-bottom-12 w-64 h-64 sm:w-80 sm:h-80 pointer-events-none select-none z-0">
        
        {/* Atmospheric Outer Glow */}
        <div className="absolute inset-0 bg-radial from-[#ffba4b]/20 via-[#00875a]/20 to-transparent rounded-full blur-2xl animate-pulse" />

        {/* Orbiting Satellite Particle 1 */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        >
          <div className="w-3 h-3 bg-[#ffba4b] rounded-full shadow-[0_0_12px_#ffba4b] absolute top-4 left-1/2 -translate-x-1/2" />
        </motion.div>

        {/* Orbiting Ring 1 (Tilted Outer Ring) */}
        <div className="absolute inset-2 border border-white/15 rounded-full rotate-45 transform" />
        <div className="absolute inset-8 border border-emerald-400/20 rounded-full -rotate-12 transform" />

        {/* Main Rotating Wireframe SVG Globe */}
        <motion.div
          className="w-full h-full flex items-center justify-center opacity-30 sm:opacity-40"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            {/* Outer Circle Sphere */}
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1.8" />
            
            {/* Horizontal Parallels (Latitudes) */}
            <ellipse cx="100" cy="100" rx="90" ry="30" stroke="currentColor" strokeDasharray="3 3" />
            <ellipse cx="100" cy="100" rx="90" ry="60" stroke="currentColor" />
            <ellipse cx="100" cy="65" rx="75" ry="18" stroke="currentColor" strokeDasharray="2 2" />
            <ellipse cx="100" cy="135" rx="75" ry="18" stroke="currentColor" strokeDasharray="2 2" />
            
            {/* Vertical Meridians (Longitudes) */}
            <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="100" cy="100" rx="32" ry="90" stroke="currentColor" />
            <ellipse cx="100" cy="100" rx="64" ry="90" stroke="currentColor" strokeDasharray="4 2" />
            <line x1="10" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="1.5" />

            {/* Glowing Focal Centers & Nodes */}
            <circle cx="100" cy="100" r="4" fill="#ffba4b" />
            <circle cx="68" cy="70" r="3" fill="#00875a" />
            <circle cx="132" cy="130" r="3" fill="#00875a" />
            <circle cx="140" cy="65" r="2.5" fill="#ffffff" />
            <circle cx="60" cy="135" r="2.5" fill="#ffffff" />
          </svg>
        </motion.div>
      </div>

      {/* Floating Sparkle Particles */}
      <motion.div
        className="absolute top-4 right-1/3 w-1.5 h-1.5 bg-[#ffba4b] rounded-full shadow-[0_0_8px_#ffba4b]"
        animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-6 left-1/4 w-2 h-2 bg-emerald-300 rounded-full shadow-[0_0_10px_#6ee7b7]"
        animate={{ y: [0, 8, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Side: Badges, Title & Subtitle */}
        <div className="space-y-2.5 max-w-xl">
          
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Mode Visiteur Public Pill */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center space-x-1.5 bg-linear-to-r from-[#00875a] to-[#00a870] text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md border border-emerald-300/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <Eye className="w-3 h-3 ml-0.5" />
              <span>Mode Visiteur Public</span>
            </motion.div>

            {/* UNFPA Senegal Pill */}
            <div className="inline-flex items-center space-x-1.5 bg-white/15 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full border border-white/25 shadow-xs">
              <Globe className="w-3 h-3 text-[#ffba4b]" />
              <span>UNFPA Sénégal</span>
            </div>

            {/* Guide & Onboarding Interactive Badge */}
            {onNavigateToOnboarding && (
              <motion.button
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNavigateToOnboarding}
                className="inline-flex items-center space-x-1.5 bg-[#ffba4b]/20 hover:bg-[#ffba4b]/30 text-[#ffba4b] text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider border border-[#ffba4b]/40 shadow-xs cursor-pointer transition-colors"
              >
                <Sparkles className="w-3 h-3 text-[#ffba4b]" />
                <span>Guide / Onboarding</span>
              </motion.button>
            )}
          </div>

          {/* Main Title with Sparkle Icon */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center space-x-2 drop-shadow-sm">
              <span>UNFPA Connected Walk</span>
              <Sparkles className="w-5 h-5 text-[#ffba4b] animate-bounce shrink-0" />
            </h1>

            {/* Subtitle / Tagline */}
            <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed drop-shadow-xs">
              {tagline}
            </p>
          </div>
        </div>

        {/* Right Side: Enhanced Auth Action Buttons with Generous Spacing & High-End Animations */}
        <div className="flex flex-row items-center gap-4 sm:gap-5 shrink-0 pt-1 lg:pt-0">
          
          {/* Se connecter (Glassmorphism Frosted Pill) */}
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigateToLogin}
            className="group relative bg-white/15 hover:bg-white/25 active:bg-white/30 text-white border border-white/40 hover:border-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 shadow-md backdrop-blur-md flex items-center space-x-2 whitespace-nowrap cursor-pointer hover:shadow-[0_8px_20px_rgba(255,255,255,0.2)]"
          >
            <LogIn className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            <span>{loginBtnText}</span>
          </motion.button>

          {/* S'inscrire (Vibrant Radiant Amber CTA with Shimmer & Animated Arrow) */}
          <motion.button
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNavigateToRegister}
            className="group relative bg-linear-to-r from-[#ffba4b] via-[#ffa91f] to-[#ff9800] text-[#1b1b1b] hover:text-black px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 shadow-lg hover:shadow-[0_10px_25px_rgba(255,186,75,0.45)] flex items-center space-x-2.5 whitespace-nowrap cursor-pointer overflow-hidden border border-yellow-200"
          >
            {/* Shimmer light sweep animation across button */}
            <motion.div
              className="absolute top-0 bottom-0 left-0 w-8 bg-linear-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ['-100%', '300%'] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
            />

            <UserPlus className="w-4 h-4 text-[#1b1b1b] group-hover:scale-110 transition-transform relative z-10" />
            <span className="relative z-10 font-black">{registerBtnText}</span>
            <ArrowRight className="w-4 h-4 text-[#1b1b1b] group-hover:translate-x-1.5 transition-transform duration-300 relative z-10 shrink-0" />
          </motion.button>
        </div>

      </div>
    </div>
  );
};
