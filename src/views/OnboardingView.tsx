import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  QrCode,
  Trophy,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Compass,
  TreePine,
  Zap,
  Award,
  Footprints,
  Flame,
  HeartPulse,
  Users2,
  Globe2,
  Check,
  RotateCcw,
  Smartphone,
  Star,
  MapPin,
  Play,
  WifiOff,
  PhoneCall,
  FileCheck,
  CheckCheck
} from 'lucide-react';

interface OnboardingViewProps {
  onComplete: () => void;
  onSkip: () => void;
  onNavigateToRegister?: () => void;
  onNavigateToLogin?: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  onComplete,
  onSkip,
  onNavigateToRegister,
  onNavigateToLogin,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [demoScanSuccess, setDemoScanSuccess] = useState(false);
  const [demoQuizAnswer, setDemoQuizAnswer] = useState<string | null>(null);
  const [activeBadgeIndex, setActiveBadgeIndex] = useState(0);

  const slides = [
    {
      id: 1,
      stepNumber: '1',
      shortTitle: 'Événement',
      badge: 'Grande Randonnée Nationale 2026',
      badgeColor: 'bg-[#006097]',
      title: 'Bienvenue sur EcoTrek Sénégal',
      subtitle:
        'La plus grande marche connectée et citoyenne pour la jeunesse, le climat, la santé reproductive et les 17 Objectifs de Développement Durable.',
      heroImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
      tagline: 'UNFPA • Ministère de la Jeunesse • CNOSS • CNJS',
      stats: [
        { label: 'Checkpoints ODD', value: '17', color: 'text-emerald-400' },
        { label: 'Régions Réunies', value: '14', color: 'text-[#ffba4b]' },
        { label: 'Parcours Citoyen', value: '5 km', color: 'text-sky-300' }
      ],
      points: [
        'Parcours sécurisé de 5 km à la Place du Souvenir (Dakar)',
        'Mobilisation de plus de 1 500 jeunes et volontaires',
        'Partenariat officiel UNFPA pour les ODD et la santé des jeunes'
      ]
    },
    {
      id: 2,
      stepNumber: '2',
      shortTitle: 'Scan Offline',
      badge: 'Technologie 100% Hors-Ligne',
      badgeColor: 'bg-[#00875a]',
      title: 'Scannez les 17 Balises ODD sans 4G',
      subtitle:
        'Chaque checkpoint dispose d’une balise QR Code interactive. Scannez-les même sans connexion internet : l’application enregistre tout localement !',
      heroImage: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop',
      tagline: 'Stockage Sécurisé & Synchro Automatique',
      isScanDemo: true,
      points: [
        'Validation instantanée par QR Code sans réseau 4G',
        'Gain de +150 XP par balise ODD validée',
        'Synchronisation automatique dès que le réseau réapparaît'
      ]
    },
    {
      id: 3,
      stepNumber: '3',
      shortTitle: 'Quiz Santé',
      badge: 'Olympiades & Savoirs Jeunesse',
      badgeColor: 'bg-[#e07a00]',
      title: 'Quiz Santé Reproductive & VBG',
      subtitle:
        'À chaque étape, testez vos connaissances sur la Santé Sexuelle et Reproductive (SSR), le climat et l’assistance VBG (Ligne 116).',
      heroImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
      tagline: 'Sensibilisation Interactive & Impact Réel',
      isQuizDemo: true,
      points: [
        'Questions simples et éducatives adaptées aux jeunes',
        'Informations clés sur les droits, le planning et la santé',
        'Numéro Vert d’assistance 116 accessible en 1 clic'
      ]
    },
    {
      id: 4,
      stepNumber: '4',
      shortTitle: 'Badges & Podium',
      badge: 'Gamification & Récompenses',
      badgeColor: 'bg-[#ba0030]',
      title: 'Collectionnez les Badges & Hissez votre Région',
      subtitle:
        'Gagnez des points d’expérience (XP), débloquez des trophées virtuels et faites monter votre région sur le podium national en direct !',
      heroImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
      tagline: 'Cap sur les JOJ Dakar 2026',
      isBadgesDemo: true,
      points: [
        'Classement dynamique en direct des 14 régions du Sénégal',
        'Badges exclusifs : Champion Santé, Égalité des Genres, Climat',
        'Diplôme Officiel de Randonneur Citoyen généré à la fin'
      ]
    },
    {
      id: 5,
      stepNumber: '5',
      shortTitle: 'Inscription',
      badge: 'Passeport Gratuit 2026',
      badgeColor: 'bg-linear-to-r from-[#006097] via-[#00875a] to-[#ffba4b]',
      title: 'Créez votre Badge Participant en 30s',
      subtitle:
        'L’inscription est 100% gratuite et ouverte à tous. Obtenez immédiatement votre QR Code personnel pour émarger et participer à la marche.',
      heroImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop',
      tagline: 'Rejoignez la Grande Aventure Citoyenne',
      isReadyDemo: true,
      points: [
        'Badge Numérique officiel avec QR Code unique',
        'Accès aux 17 checkpoints et stands d’animation',
        'Collation, T-shirt et kit du participant offerts'
      ]
    }
  ];

  const slide = slides[currentSlide];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      if (onNavigateToRegister) onNavigateToRegister();
      else onComplete();
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const demoBadges = [
    { title: 'Inscrit EcoTrek', icon: '🌲', xp: '+100 XP', label: 'Badge Départ' },
    { title: 'Santé & Bien-être', icon: '❤️', xp: '+250 XP', label: 'ODD 3' },
    { title: 'Égalité des Genres', icon: '⚖️', xp: '+250 XP', label: 'ODD 5' },
    { title: 'Dakar 2026 Ready', icon: '🔥', xp: '+500 XP', label: 'Podium' },
  ];

  return (
    <div className="max-w-xl mx-auto px-3.5 sm:px-4 py-4 min-h-[92vh] flex flex-col justify-between space-y-4 no-scrollbar">
      {/* Top Header: Brand + Step Navigation Bar */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#006097] to-[#00875a] text-white flex items-center justify-center font-extrabold shadow-sm ring-2 ring-white">
              <TreePine className="w-4.5 h-4.5 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg font-black text-[#006097] tracking-tight">
                  Eco<span className="text-[#1b1b1b]">Trek</span>
                </span>
                <span className="bg-[#ffba4b]/20 text-[#8c5200] text-[10px] font-black px-2 py-0.5 rounded-md border border-[#ffba4b]/40 uppercase tracking-wider">
                  Guide Visiteur
                </span>
              </div>
              <p className="text-[10px] text-[#64748b] font-bold">
                Marche Connectée pour les ODD • UNFPA Sénégal
              </p>
            </div>
          </div>

          <button
            onClick={onSkip}
            className="text-xs font-black text-[#64748b] hover:text-[#006097] bg-white hover:bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs transition-colors cursor-pointer"
          >
            Passer
          </button>
        </div>

        {/* Step Indicator Tabs */}
        <div className="grid grid-cols-5 gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200">
          {slides.map((s, idx) => {
            const isActive = currentSlide === idx;
            const isPassed = currentSlide > idx;
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`py-1.5 px-1 rounded-xl text-[10px] sm:text-[11px] font-black transition-all flex flex-col items-center justify-center cursor-pointer ${
                  isActive
                    ? 'bg-[#006097] text-white shadow-sm'
                    : isPassed
                    ? 'bg-emerald-100/70 text-emerald-800 hover:bg-emerald-100'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                }`}
              >
                <span className="leading-tight">Étape {s.stepNumber}</span>
                <span className="text-[9px] font-medium hidden xs:inline truncate max-w-[70px]">
                  {s.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Slide Content Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden flex flex-col flex-1"
        >
          {/* Visual Showcase Banner */}
          <div className="relative h-44 sm:h-52 bg-slate-950 overflow-hidden flex items-center justify-center p-3">
            <img
              src={slide.heroImage}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent" />

            {/* Top Floating Badge */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
              <span className={`${slide.badgeColor} text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-full shadow-md uppercase tracking-wider border border-white/20`}>
                {slide.badge}
              </span>
              <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-0.5 rounded-full border border-white/20">
                {currentSlide + 1} / {slides.length}
              </span>
            </div>

            {/* Interactive Component Area in Hero */}
            <div className="relative z-10 w-full max-w-sm px-2">
              {slide.stats && (
                <div className="grid grid-cols-3 gap-2">
                  {slide.stats.map((stat, i) => (
                    <div
                      key={i}
                      className="bg-black/60 backdrop-blur-md p-2 rounded-2xl border border-white/20 text-center text-white shadow-lg"
                    >
                      <span className={`block text-lg font-black ${stat.color}`}>{stat.value}</span>
                      <span className="text-[9px] font-bold text-slate-200 leading-tight block">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {slide.isScanDemo && (
                <div className="flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setDemoScanSuccess(!demoScanSuccess)}
                    className={`p-3 rounded-2xl border-2 backdrop-blur-md shadow-xl flex items-center space-x-3 transition-all cursor-pointer ${
                      demoScanSuccess
                        ? 'bg-emerald-600/95 border-emerald-300 text-white'
                        : 'bg-black/75 border-[#ffba4b] text-white animate-pulse'
                    }`}
                  >
                    {demoScanSuccess ? (
                      <>
                        <CheckCircle2 className="w-7 h-7 text-emerald-200 shrink-0" />
                        <div className="text-left">
                          <span className="block text-xs font-black">Checkpoint ODD #3 Validé !</span>
                          <span className="text-[10px] font-bold text-emerald-100">+150 XP Gagnés • Mode Offline</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <QrCode className="w-7 h-7 text-[#ffba4b] shrink-0" />
                        <div className="text-left">
                          <span className="block text-xs font-black">Tester le Scan Démo</span>
                          <span className="text-[10px] text-amber-200 font-bold">Cliquez pour simuler le scan</span>
                        </div>
                      </>
                    )}
                  </motion.button>
                </div>
              )}

              {slide.isQuizDemo && (
                <div className="space-y-1.5">
                  <div className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-center text-white">
                    <span className="text-[11px] font-black text-amber-300 block">
                      Exemple : Ligne Verte d'assistance VBG au Sénégal ?
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDemoQuizAnswer('116')}
                      className={`py-2 px-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                        demoQuizAnswer === '116'
                          ? 'bg-emerald-600 border-emerald-300 text-white shadow-md'
                          : 'bg-black/60 border-white/30 text-white hover:bg-black/80'
                      }`}
                    >
                      {demoQuizAnswer === '116' ? '✓ Ligne 116 (Correct !)' : 'Ligne 116 (Gratuit)'}
                    </button>
                    <button
                      onClick={() => setDemoQuizAnswer('999')}
                      className={`py-2 px-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                        demoQuizAnswer === '999'
                          ? 'bg-rose-600 border-rose-300 text-white shadow-md'
                          : 'bg-black/60 border-white/30 text-white hover:bg-black/80'
                      }`}
                    >
                      {demoQuizAnswer === '999' ? '✗ Réessayez 116' : 'Ligne 999'}
                    </button>
                  </div>
                </div>
              )}

              {slide.isBadgesDemo && (
                <div className="flex items-center justify-center space-x-2">
                  {demoBadges.map((b, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.1, y: -3 }}
                      onClick={() => setActiveBadgeIndex(idx)}
                      className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center p-1 border shadow-md backdrop-blur-md transition-all cursor-pointer ${
                        activeBadgeIndex === idx
                          ? 'bg-white text-[#1b1b1b] border-amber-400 ring-2 ring-amber-300 scale-105'
                          : 'bg-black/50 text-white border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <span className="text-lg">{b.icon}</span>
                      <span className="text-[8px] font-black">{b.xp}</span>
                    </motion.div>
                  ))}
                </div>
              )}

              {slide.isReadyDemo && (
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center space-x-2 bg-emerald-600/90 text-white text-xs font-black px-3.5 py-1.5 rounded-full border border-emerald-300 shadow-md">
                    <CheckCheck className="w-4 h-4 text-emerald-200" />
                    <span>Prêt pour le départ à la Place du Souvenir !</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description & Key Feature Highlights */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-black text-[#0f172a] tracking-tight">
                {slide.title}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-[#475569] leading-relaxed">
                {slide.subtitle}
              </p>
            </div>

            {/* Checklist highlights with icons */}
            <div className="space-y-1.5 bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                Points clés de cette étape :
              </span>
              {slide.points.map((pt, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00875a] shrink-0 mt-0.5" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Navigation Buttons */}
      <div className="space-y-2 pt-1">
        {currentSlide === slides.length - 1 ? (
          <div className="space-y-2">
            {/* Primary Action: Create Badge */}
            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={onNavigateToRegister || onComplete}
              className="w-full bg-linear-to-r from-[#006097] via-[#007abd] to-[#00875a] hover:opacity-95 text-white font-black py-3.5 px-5 rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-[#006097]/25 transition-all text-xs sm:text-sm cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#ffba4b] fill-[#ffba4b]" />
              <span>Créer mon Badge Participant (100% Gratuit)</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* Secondary actions: Explore Visitor or Login */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onComplete}
                className="bg-white hover:bg-slate-50 text-[#006097] font-black py-2.5 px-3 rounded-2xl border border-slate-200 shadow-2xs transition-all text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Espace Visiteur</span>
              </button>

              <button
                onClick={onNavigateToLogin || onComplete}
                className="bg-white hover:bg-slate-50 text-[#1b1b1b] font-black py-2.5 px-3 rounded-2xl border border-slate-200 shadow-2xs transition-all text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Déjà inscrit ? Connexion</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            {currentSlide > 0 && (
              <button
                onClick={handlePrev}
                className="bg-white hover:bg-slate-100 text-[#64748b] font-black py-3 px-4 rounded-2xl border border-slate-200 shadow-2xs transition-all text-xs flex items-center justify-center space-x-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Retour</span>
              </button>
            )}

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={handleNext}
              className="flex-1 bg-[#006097] hover:bg-[#007abd] text-white font-black py-3 px-5 rounded-2xl flex items-center justify-center space-x-2 shadow-md shadow-[#006097]/25 transition-all text-xs sm:text-sm cursor-pointer"
            >
              <span>Continuer la Découverte</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};
