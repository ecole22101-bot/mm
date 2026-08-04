import React, { useState } from 'react';
import {
  Calendar, MapPin, Trophy, Users, HeartHandshake, ShieldCheck, QrCode, Sparkles,
  Info, Globe, Download, Phone, Mail, Send, ChevronDown, Clock, Map, Award, CheckCircle2,
  Newspaper, Image as ImageIcon, Flame, ArrowRight, Lock, MessageSquare, PlayCircle, Layers,
  HeartPulse, Activity, ShieldAlert, Footprints, Zap, Check, X, ChevronRight, Eye,
  BookOpen, HelpCircle, Lightbulb, Compass, Stethoscope, Share2, BarChart3, Landmark, Medal, Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckpointRecord } from '../offline/database';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';
import { AnimatedAgendaTimeline } from '../components/visitor/AnimatedAgendaTimeline';
import { AnimatedPartnersShowcase } from '../components/visitor/AnimatedPartnersShowcase';
import { VisitorNavBar, VisitorTabType } from '../components/visitor/VisitorNavBar';
import { VisitorHeroHeader } from '../components/visitor/VisitorHeroHeader';

interface VisitorViewProps {
  checkpoints: CheckpointRecord[];
  onNavigateToRegister: () => void;
  onNavigateToLogin: () => void;
  onNavigateToOnboarding?: () => void;
  onOpenAIChat?: () => void;
}

export const VisitorView: React.FC<VisitorViewProps> = ({
  checkpoints,
  onNavigateToRegister,
  onNavigateToLogin,
  onNavigateToOnboarding,
  onOpenAIChat,
}) => {
  const [activeVisitorTab, setActiveVisitorTab] = useState<VisitorTabType>('home');
  const [currentLang, setCurrentLang] = useState<'FR' | 'EN' | 'WO'>('FR');
  const [selectedFaq, setSelectedFaq] = useState<number | null>(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [showLoginPromptModal, setShowLoginPromptModal] = useState(false);
  const [selectedThemeModal, setSelectedThemeModal] = useState<'sr' | 'vbg' | 'odd' | null>(null);

  // Language translations map for key strings
  const translations = {
    FR: {
      tagline: 'Randonnée Connectée pour les ODD & la Jeunesse',
      welcome: "Bienvenue sur l'événement national UNFPA Connected Walk",
      registerBtn: "S'inscrire",
      loginBtn: 'Se connecter',
      statsTitle: 'Statistiques Publiques en Temps Réel',
      readOnlyNotice: 'Mode Visiteur (Lecture Seule) — Inscrivez-vous pour scanner et accumuler des points XP !',
    },
    EN: {
      tagline: 'Connected Trek for SDGs & Youth Empowerment',
      welcome: 'Welcome to the UNFPA Connected Walk National Event',
      registerBtn: 'Sign Up',
      loginBtn: 'Sign In',
      statsTitle: 'Real-time Public Statistics',
      readOnlyNotice: 'Visitor Mode (Read Only) — Sign up to scan checkpoints and earn XP points!',
    },
    WO: {
      tagline: 'Dokku ndaw ñi ngir ODD ak Wér-gu-yaram',
      welcome: 'Dalal ak jàmm ci biseu UNFPA Connected Walk',
      registerBtn: 'Bindu',
      loginBtn: 'Dugg ci sa kont',
      statsTitle: 'Limu mbolo mi ak kilometer yi',
      readOnlyNotice: 'Mode Visiteur — Bindul ngir man a scane yéeneen points XP!',
    },
  };

  const t = translations[currentLang];

  // FAQ Items
  const faqItems = [
    {
      q: "Qu'est-ce que l'UNFPA Connected Walk (EcoTrek) ?",
      a: "C'est une grande marche connectée et citoyenne organisée par l'UNFPA Sénégal avec le Ministère de la Jeunesse. Elle rassemble les jeunes autour des 17 Objectifs de Développement Durable (ODD), de la Santé Reproductive (SR) et de la lutte contre les VBG."
    },
    {
      q: "Comment participer et valider les checkpoints ?",
      a: "L'inscription est gratuite ! Une fois votre profil créé, vous recevez un Badge Numérique avec QR code. Pendant le parcours à la Place du Souvenir, scannez les QR codes des 17 étapes pour débloquer des QCM et gagner des XP."
    },
    {
      q: "L'application fonctionne-t-elle sans connexion Internet ?",
      a: "Oui ! EcoTrek est une PWA Offline-First. Vous pouvez valider vos étapes et répondre aux quiz hors-ligne. Vos données seront synchronisées automatiquement dès le retour d'un réseau."
    },
    {
      q: "Quels sont les lots et récompenses ?",
      a: "Les meilleurs randonneurs et les meilleures équipes régionales reçoivent des Pass Numériques certifies UNFPA, des diplômes officiels et des équipements de sport éco-responsables."
    }
  ];

  // Program Agenda
  const agendaItems = [
    { time: '07:30', title: 'Accueil & Émargement', desc: 'Rassemblement des équipes régionales et vérification des Badges Numériques.' },
    { time: '08:15', title: 'Cérémonie d\'Ouverture & Échauffement', desc: 'Allocution des officiels UNFPA et Ministère, échauffement collectif avec coaches.' },
    { time: '09:00', title: 'Départ de la Randonnée Connectée (5 km)', desc: 'Top départ du parcours des 17 checkpoints ODD autour de la Place du Souvenir.' },
    { time: '11:30', title: 'Olympiades Jeunesse & Stand SR / VBG', desc: 'Sessions interactives de quiz, tables rondes et stands de sensibilisation.' },
    { time: '13:00', title: 'Remise des Trophées & Clôture', desc: 'Annonce des gagnants individuels et de la région championne au classement.' },
  ];

  // News items
  const newsList = [
    {
      date: '04 Août 2026',
      title: 'Ouverture des Inscriptions Officielles pour les 14 Régions',
      summary: 'Plus de 1 500 jeunes sont attendus à la Place du Souvenir Africain de Dakar. Téléchargez la PWA et préparez votre badge.',
      category: 'Annonce Officielle'
    },
    {
      date: '02 Août 2026',
      title: 'Focus Thématique : Santé Reproductive & Égalité de Genre',
      summary: 'Les checkpoints 3 (Santé) et 5 (Égalité) proposeront des quiz exclusifs animés par les Jeunes Ambassadeurs UNFPA.',
      category: 'Sensibilisation'
    },
    {
      date: '28 Juillet 2026',
      title: 'Mode Offline-First Activé sur l\'App PWA',
      summary: 'Aucun problème de réseau ! Validez votre marche même sans réseau 4G grâce au stockage IndexedDB embarqué.',
      category: 'Technologie'
    }
  ];

  // Photo gallery & Testimonials
  const galleryPhotos = [
    { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop', caption: 'Marche citoyenne pour la planète' },
    { url: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=600&auto=format&fit=crop', caption: 'Validation QR Code aux checkpoints' },
    { url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop', caption: 'Sensibilisation Santé Reproductive' },
    { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop', caption: 'Podium et récompenses des équipes' }
  ];

  const testimonials = [
    { name: 'Fatou Ndiaye', role: 'Ambassadrice Jeunesse Thiès', text: 'Une expérience extraordinaire ! Allier le sport, l\'éducation aux ODD et le numérique offline change la donne pour nos communautés.' },
    { name: 'Ousmane Fall', role: 'Randonneur Dakar', text: 'Scanner les checkpoints et répondre aux QCM sur la santé nous motive à aller jusqu au bout des 5 km !' }
  ];

  // Handle contact form submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setContactSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Visitor Animated Hero Header with Rotating 3D Globe & Enhanced Auth Buttons */}
      <VisitorHeroHeader
        tagline={t.tagline}
        loginBtnText={t.loginBtn}
        registerBtnText={t.registerBtn}
        onNavigateToLogin={onNavigateToLogin}
        onNavigateToRegister={onNavigateToRegister}
        onNavigateToOnboarding={onNavigateToOnboarding}
      />

      {/* Visitor Animated Secondary Navigation Bar */}
      <VisitorNavBar
        activeTab={activeVisitorTab}
        onTabChange={(tab) => setActiveVisitorTab(tab)}
      />

      {/* Animated Tab Content Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeVisitorTab}
          initial={{ opacity: 0, y: 12, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.995 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="w-full"
        >
          {/* TAB 1: 🏠 DÉCOUVRIR L'ÉVÉNEMENT */}
          {activeVisitorTab === 'home' && (
        <div className="space-y-5">
          {/* Interactive Onboarding Discovery Banner for Visitors */}
          {onNavigateToOnboarding && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-linear-to-r from-[#004e7c] via-[#006097] to-[#00875a] rounded-3xl p-4 sm:p-5 text-white shadow-md border border-white/20 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 relative z-10">
                <div className="inline-flex items-center space-x-1.5 bg-[#ffba4b]/20 border border-[#ffba4b]/40 px-2.5 py-0.5 rounded-full text-[10px] font-black text-[#ffba4b] uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-[#ffba4b]" />
                  <span>Guide Interactif & Onboarding</span>
                </div>
                <h3 className="text-base sm:text-lg font-black tracking-tight text-white">
                  Nouveau sur EcoTrek ? Lancez l'Onboarding Interactif !
                </h3>
                <p className="text-xs text-white/90 leading-relaxed max-w-xl">
                  Découvrez en 1 minute le fonctionnement des 17 checkpoints ODD, la technologie Offline-First, les quiz santé et la validation des badges.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNavigateToOnboarding}
                className="shrink-0 bg-[#ffba4b] hover:bg-[#ffa91f] text-[#1b1b1b] font-black px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap border border-amber-200"
              >
                <PlayCircle className="w-4 h-4 text-[#1b1b1b]" />
                <span>Lancer le Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </motion.div>
          )}

          {/* Welcome Showcase Banner - Animated & Interactive */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="bg-white rounded-3xl border border-[#e2e8f0] shadow-sm hover:shadow-md transition-shadow overflow-hidden relative"
          >
            {/* Top Multi-Color Olympic / SDG Accent Ribbon */}
            <div className="h-1.5 w-full bg-linear-to-r from-[#006097] via-[#00875a] via-[#ffba4b] to-[#ba0030]" />

            {/* Subtle background ambient glows */}
            <div className="absolute -right-16 -top-16 w-52 h-52 bg-[#006097]/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-52 h-52 bg-[#00875a]/5 rounded-full blur-2xl pointer-events-none" />

            <div className="p-5 sm:p-7 space-y-6 relative z-10">
              {/* Header Title & Eyebrow */}
              <div className="space-y-3.5">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center space-x-2 bg-[#e6f3fa] border border-[#006097]/25 px-3 py-1 rounded-full shadow-2xs"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00875a] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00875a]"></span>
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
                  <span className="text-[10px] sm:text-[11px] font-black text-[#006097] uppercase tracking-wider">
                    Marche Citoyenne & Engagement Jeunesse
                  </span>
                </motion.div>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#1b1b1b] tracking-tight leading-snug">
                  Marcher, Apprendre & S'engager{' '}
                  <span className="bg-linear-to-r from-[#006097] via-[#007abd] to-[#00875a] bg-clip-text text-transparent">
                    pour les ODD au Sénégal
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-[#404851] leading-relaxed max-w-3xl">
                  Organisée par le FNUAP (UNFPA Sénégal) en partenariat avec le Ministère de la Jeunesse et du Sport, la{' '}
                  <strong className="text-[#006097] font-extrabold">UNFPA Connected Walk</strong> réunit des milliers de jeunes randonneurs pour célébrer le sport, promouvoir la santé de la reproduction, lutter contre les violences basées sur le genre et soutenir l'agenda 2030 des 17 ODD.
                </p>

                {/* Quick Key Highlights Bar with Crisp Spacing & Responsive Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1 pb-0.5">
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 sm:p-3 rounded-2xl flex items-center space-x-2.5 shadow-2xs hover:shadow-xs transition-shadow">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#006097]/10 flex items-center justify-center shrink-0">
                      <Footprints className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#006097]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs sm:text-sm font-black text-[#1b1b1b] block truncate">5 km</span>
                      <span className="text-[10px] text-[#64748b] font-medium block truncate">Randonnée</span>
                    </div>
                  </div>

                  <div className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 sm:p-3 rounded-2xl flex items-center space-x-2.5 shadow-2xs hover:shadow-xs transition-shadow">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#00875a]/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#00875a]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs sm:text-sm font-black text-[#1b1b1b] block truncate">17 ODD</span>
                      <span className="text-[10px] text-[#64748b] font-medium block truncate">Checkpoints</span>
                    </div>
                  </div>

                  <div className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 sm:p-3 rounded-2xl flex items-center space-x-2.5 shadow-2xs hover:shadow-xs transition-shadow">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#ffba4b]/15 flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-amber-700" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs sm:text-sm font-black text-[#1b1b1b] block truncate">14 Régions</span>
                      <span className="text-[10px] text-[#64748b] font-medium block truncate">Mobilisées</span>
                    </div>
                  </div>

                  <div className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 sm:p-3 rounded-2xl flex items-center space-x-2.5 shadow-2xs hover:shadow-xs transition-shadow">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#ba0030]/10 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#ba0030]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs sm:text-sm font-black text-[#1b1b1b] block truncate">100% PWA</span>
                      <span className="text-[10px] text-[#64748b] font-medium block truncate">Offline-First</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Key Themes Interactive Animated Cards (SR, VBG, ODD) */}
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                {/* CARD 1: Santé Reproductive */}
                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    onClick={() => setSelectedThemeModal('sr')}
                    className="group bg-linear-to-b from-[#f0f8fc] via-[#f8fbfe] to-white border border-[#006097]/20 hover:border-[#006097] p-5 rounded-2xl sm:rounded-3xl space-y-4 cursor-pointer shadow-2xs hover:shadow-lg hover:shadow-[#006097]/10 transition-all flex flex-col justify-between h-full relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#006097]/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
                    
                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center justify-between">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.1 }}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-linear-to-br from-[#006097] to-[#007abd] text-white flex items-center justify-center shadow-md shadow-[#006097]/25 ring-4 ring-white"
                        >
                          <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-pulse" />
                        </motion.div>
                        <span className="bg-blue-100/80 text-[#006097] border border-[#006097]/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                          ODD 3 & 5
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-black text-[#006097] group-hover:text-[#004e7c] transition-colors flex items-center space-x-1.5">
                          <span>Santé Reproductive (SR)</span>
                        </h3>
                        <p className="text-xs text-[#404851] leading-relaxed mt-1">
                          Information, dépistage gratuit, droits en santé sexuelle et éducation complète des jeunes.
                        </p>
                      </div>

                      {/* Bullet Highlights */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-start space-x-2 text-[11px] text-[#006097] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#006097] shrink-0 mt-0.5" />
                          <span className="leading-tight">Dépistage & conseils gratuits</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#006097] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#006097] shrink-0 mt-0.5" />
                          <span className="leading-tight">Santé Sexuelle & Droits Ados</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#006097] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#006097] shrink-0 mt-0.5" />
                          <span className="leading-tight">Centres Conseil Ados (CCA)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#006097]/15 flex items-center justify-between text-xs font-black text-[#006097] group-hover:translate-x-0.5 transition-transform">
                      <span>Explorer le module SR</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </StaggerItem>

                {/* CARD 2: Lutte contre les VBG */}
                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    onClick={() => setSelectedThemeModal('vbg')}
                    className="group bg-linear-to-b from-[#fff4f6] via-[#fffbfb] to-white border border-[#ba0030]/20 hover:border-[#ba0030] p-5 rounded-2xl sm:rounded-3xl space-y-4 cursor-pointer shadow-2xs hover:shadow-lg hover:shadow-[#ba0030]/10 transition-all flex flex-col justify-between h-full relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#ba0030]/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center justify-between">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.1 }}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-linear-to-br from-[#ba0030] to-[#e11d48] text-white flex items-center justify-center shadow-md shadow-[#ba0030]/25 ring-4 ring-white"
                        >
                          <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </motion.div>
                        <span className="bg-rose-100/80 text-[#ba0030] border border-[#ba0030]/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                          Tolérance Zéro
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-black text-[#ba0030] group-hover:text-[#930026] transition-colors flex items-center space-x-1.5">
                          <span>Lutte contre les VBG</span>
                        </h3>
                        <p className="text-xs text-[#404851] leading-relaxed mt-1">
                          Sensibilisation contre les violences faites aux femmes et filles, écoute et assistance psychosociale.
                        </p>
                      </div>

                      {/* Bullet Highlights */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-start space-x-2 text-[11px] text-[#ba0030] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ba0030] shrink-0 mt-0.5" />
                          <span className="leading-tight">Ligne Verte d'urgence 116</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#ba0030] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ba0030] shrink-0 mt-0.5" />
                          <span className="leading-tight">Écoute & Assistance 24/7</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#ba0030] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ba0030] shrink-0 mt-0.5" />
                          <span className="leading-tight">Prise en charge psychosociale</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#ba0030]/15 flex items-center justify-between text-xs font-black text-[#ba0030] group-hover:translate-x-0.5 transition-transform">
                      <span>Guide & Assistance VBG</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </StaggerItem>

                {/* CARD 3: 17 ODD de l'ONU */}
                <StaggerItem>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    onClick={() => setSelectedThemeModal('odd')}
                    className="group bg-linear-to-b from-[#f0faf4] via-[#f8fdfa] to-white border border-[#00875a]/20 hover:border-[#00875a] p-5 rounded-2xl sm:rounded-3xl space-y-4 cursor-pointer shadow-2xs hover:shadow-lg hover:shadow-[#00875a]/10 transition-all flex flex-col justify-between h-full relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#00875a]/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />

                    <div className="space-y-3 relative z-10">
                      <div className="flex items-center justify-between">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.1 }}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-linear-to-br from-[#00875a] to-[#10b981] text-white flex items-center justify-center shadow-md shadow-[#00875a]/25 ring-4 ring-white"
                        >
                          <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </motion.div>
                        <span className="bg-emerald-100/80 text-[#00875a] border border-[#00875a]/20 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                          Agenda 2030
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-black text-[#00875a] group-hover:text-[#006040] transition-colors flex items-center space-x-1.5">
                          <span>17 ODD de l'ONU</span>
                        </h3>
                        <p className="text-xs text-[#404851] leading-relaxed mt-1">
                          17 étapes interactives sur le parcours pour relever des défis citoyens et tester ses connaissances.
                        </p>
                      </div>

                      {/* Bullet Highlights */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-start space-x-2 text-[11px] text-[#00875a] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00875a] shrink-0 mt-0.5" />
                          <span className="leading-tight">17 Checkpoints géolocalisés</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#00875a] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00875a] shrink-0 mt-0.5" />
                          <span className="leading-tight">Quiz & Défis Citoyens (XP)</span>
                        </div>
                        <div className="flex items-start space-x-2 text-[11px] text-[#00875a] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00875a] shrink-0 mt-0.5" />
                          <span className="leading-tight">Badges & Certificat Numérique</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#00875a]/15 flex items-center justify-between text-xs font-black text-[#00875a] group-hover:translate-x-0.5 transition-transform">
                      <span>Explorer les 17 ODD</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </motion.div>

          {/* Interactive AI Assistant Callout Banner */}
          {onOpenAIChat && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="bg-linear-to-r from-[#006097] via-[#007abd] to-[#00875a] rounded-3xl p-5 text-white shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-3.5 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black border border-white/30 text-white shadow-inner shrink-0">
                  <Bot className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-black tracking-tight leading-snug">
                      Une question sur l'événement ?
                    </h3>
                    <span className="bg-[#ffba4b] text-[#1b1b1b] text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                      IA Gemini
                    </span>
                  </div>
                  <p className="text-xs text-white/90 font-medium">
                    Discutez en direct avec <strong>Awa</strong>, l'assistante officielle UNFPA pour tout savoir sur le parcours, les ODD, la santé et les quiz.
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenAIChat}
                className="bg-white text-[#006097] hover:bg-[#e6f3fa] px-4 py-2.5 rounded-2xl text-xs font-black shadow-md flex items-center space-x-2 shrink-0 transition-all cursor-pointer relative z-10"
              >
                <Bot className="w-4 h-4 text-[#006097]" />
                <span>Poser une question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </motion.div>
          )}

          {/* Dynamic Interactive Timeline & Programme de la Journée */}
          <AnimatedAgendaTimeline />

          {/* Dynamic Interactive Partenaires Institutionnels & Stratégiques */}
          <AnimatedPartnersShowcase />
        </div>
      )}

      {/* TAB 2: 📅 INFOS PRATIQUES & FAQ */}
      {activeVisitorTab === 'infos' && (
        <div className="space-y-5">
          {/* Key Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#e6f3fa] text-[#006097] flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#707882] uppercase">Date & Horaire</h4>
                  <p className="text-sm font-black text-[#1b1b1b]">Samedi 12 Septembre 2026</p>
                  <p className="text-xs text-[#006097] font-bold">07:30 - 14:00 (GMT)</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#e6f7f0] text-[#00875a] flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#707882] uppercase">Lieu de Rassemblement</h4>
                  <p className="text-sm font-black text-[#1b1b1b]">Place du Souvenir Africain</p>
                  <p className="text-xs text-[#00875a] font-bold">Corniche Ouest, Dakar, Sénégal</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#fff3f5] text-[#ba0030] flex items-center justify-center font-bold">
                  <Map className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#707882] uppercase">Parcours & Checkpoints</h4>
                  <p className="text-sm font-black text-[#1b1b1b]">5 Kilomètres Pédestres</p>
                  <p className="text-xs text-[#ba0030] font-bold">17 Etapes ODD • 2h30 estimées</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#fff8eb] text-[#ffba4b] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-[#707882] uppercase">Conditions</h4>
                  <p className="text-sm font-black text-[#1b1b1b]">Ouvert à Tous les Jeunes</p>
                  <p className="text-xs text-amber-800 font-bold">Gratuit • Badge Numérique PWA</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Interactive Accordion */}
          <div className="bg-white rounded-3xl border border-[#e2e2e2] p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-black text-[#1b1b1b] flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-[#006097]" />
              <span>Foire Aux Questions (FAQ)</span>
            </h3>

            <div className="space-y-2">
              {faqItems.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-[#e2e2e2] rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setSelectedFaq(selectedFaq === idx ? null : idx)}
                    className="w-full text-left p-4 bg-[#f9f9f9] hover:bg-[#f0f0f0] flex items-center justify-between transition-colors font-extrabold text-xs text-[#1b1b1b]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#707882] transition-transform ${selectedFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {selectedFaq === idx && (
                    <div className="p-4 bg-white border-t border-[#e2e2e2] text-xs text-[#404851] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 🗺️ PARCOURS INTERACTIF (LECTURE SEULE) */}
      {activeVisitorTab === 'parcours' && (
        <div className="space-y-4">
          <div className="bg-[#fff8eb] border border-[#ffba4b]/50 p-4 rounded-2xl flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-[#ffba4b]" />
              <span className="font-bold text-[#7e5300]">
                Mode Consultation : Vous pouvez explorer le parcours et les 17 checkpoints en lecture seule.
              </span>
            </div>
            <button
              onClick={onNavigateToRegister}
              className="bg-[#006097] text-white px-3 py-1 rounded-xl font-bold text-[11px] whitespace-nowrap"
            >
              M'inscrire pour valider
            </button>
          </div>

          {/* Interactive Route Map Container Mock */}
          <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-[#1b1b1b]">Carte du Parcours (Place du Souvenir)</h3>
                <p className="text-xs text-[#404851]">17 Checkpoints ODD • Départ: Esplanade • Arrivée: Amphithéâtre</p>
              </div>
              <span className="bg-[#00875a] text-white text-[10px] font-extrabold px-3 py-1 rounded-full">
                5 KM Actifs
              </span>
            </div>

            {/* Checkpoints Grid List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-1 no-scrollbar">
              {checkpoints.map((cp) => (
                <div
                  key={cp.id}
                  className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between hover:border-[#006097] transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-[#006097] text-white flex items-center justify-center font-extrabold text-xs">
                      #{cp.oddNumber}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-[#1b1b1b]">{cp.name}</h4>
                      <p className="text-[10px] text-[#404851] truncate max-w-[170px]">{cp.theme}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowLoginPromptModal(true)}
                    className="text-[10px] font-extrabold bg-white border border-[#006097] text-[#006097] px-2.5 py-1 rounded-lg hover:bg-[#006097] hover:text-white transition-all flex items-center space-x-1"
                  >
                    <span>Valider</span>
                    <Lock className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 📊 STATISTIQUES PUBLIQUES & CLASSEMENT */}
      {activeVisitorTab === 'stats' && (
        <div className="space-y-5">
          {/* Public Live Stats Widgets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
              <span className="text-2xl font-black text-[#006097] block">1 450</span>
              <span className="text-[11px] font-bold text-[#404851]">Inscrits</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
              <span className="text-2xl font-black text-[#00875a] block">820</span>
              <span className="text-[11px] font-bold text-[#404851]">Présents</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
              <span className="text-2xl font-black text-[#ba0030] block">4 250</span>
              <span className="text-[11px] font-bold text-[#404851]">Km Parcourus</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
              <span className="text-2xl font-black text-[#ffba4b] block">3 120</span>
              <span className="text-[11px] font-bold text-[#404851]">Quiz Validés</span>
            </div>
          </div>

          {/* Regional Leaderboard (Public Read-Only) */}
          <div className="bg-white rounded-3xl border border-[#e2e2e2] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-[#1b1b1b]">Classement des Régions (Public)</h3>
                <p className="text-xs text-[#404851]">Points XP cumulés par équipe régionale</p>
              </div>
              <span className="bg-[#e6f3fa] text-[#006097] text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-[#006097]/20">
                Mise à jour directe
              </span>
            </div>

            <div className="space-y-2">
              {[
                { rank: 1, name: 'Dakar', xp: '48 500 XP', members: '480 Randonneurs', lead: true },
                { rank: 2, name: 'Thiès', xp: '34 200 XP', members: '290 Randonneurs' },
                { rank: 3, name: 'Saint-Louis', xp: '28 900 XP', members: '210 Randonneurs' },
                { rank: 4, name: 'Ziguinchor', xp: '21 400 XP', members: '180 Randonneurs' },
                { rank: 5, name: 'Kaolack', xp: '16 800 XP', members: '140 Randonneurs' },
              ].map((item) => (
                <div key={item.rank} className="p-3.5 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${item.rank === 1 ? 'bg-[#ffba4b] text-[#1b1b1b]' : 'bg-[#006097] text-white'}`}>
                      #{item.rank}
                    </span>
                    <div>
                      <h4 className="text-xs font-black text-[#1b1b1b] flex items-center space-x-1">
                        <span>{item.name}</span>
                        {item.lead && <span className="text-[9px] bg-[#ffba4b]/30 text-amber-900 font-extrabold px-1.5 py-0.5 rounded-md">1ère Équipe</span>}
                      </h4>
                      <p className="text-[10px] text-[#404851]">{item.members}</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#00875a]">{item.xp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: 📰 ACTUALITÉS & GALERIE */}
      {activeVisitorTab === 'news' && (
        <div className="space-y-5">
          {/* News items list */}
          <div className="bg-white rounded-3xl border border-[#e2e2e2] p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-[#1b1b1b]">Dernières Annonces & Communiqués</h3>
            <div className="space-y-3">
              {newsList.map((news, idx) => (
                <div key={idx} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-[#006097] text-white px-2 py-0.5 rounded-md">{news.category}</span>
                    <span className="text-[10px] font-bold text-[#707882]">{news.date}</span>
                  </div>
                  <h4 className="text-xs font-black text-[#1b1b1b]">{news.title}</h4>
                  <p className="text-[11px] text-[#404851] leading-relaxed">{news.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Photos & Videos Gallery */}
          <div className="bg-white rounded-3xl border border-[#e2e2e2] p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-[#1b1b1b]">Galerie Photos & Témoignages</h3>
            <div className="grid grid-cols-2 gap-3">
              {galleryPhotos.map((img, idx) => (
                <div key={idx} className="group relative rounded-2xl overflow-hidden border border-[#e2e2e2] h-32 bg-slate-100">
                  <img src={img.url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-2.5 flex items-end">
                    <span className="text-[10px] font-extrabold text-white leading-tight">{img.caption}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="pt-2 space-y-2">
              <h4 className="text-xs font-extrabold text-[#707882] uppercase">Témoignages des Randonneurs</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {testimonials.map((t, i) => (
                  <div key={i} className="p-3 bg-[#e6f3fa] border border-[#006097]/20 rounded-2xl space-y-1">
                    <p className="text-[11px] text-[#1b1b1b] italic font-medium">"{t.text}"</p>
                    <p className="text-[10px] font-black text-[#006097]">{t.name} • <span className="text-[#404851] font-normal">{t.role}</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: 📞 CONTACT & PWA */}
      {activeVisitorTab === 'contact' && (
        <div className="space-y-5">
          {/* PWA Download Card */}
          <div className="bg-gradient-to-r from-[#ba0030] to-[#df2745] text-white p-6 rounded-3xl shadow-md space-y-3">
            <div className="flex items-center space-x-3">
              <Download className="w-8 h-8 text-white animate-bounce" />
              <div>
                <h3 className="text-base font-black">Installer l'Application EcoTrek PWA</h3>
                <p className="text-xs text-white/90">Accédez au mode Offline-First sur votre écran d'accueil sans passer par le store.</p>
              </div>
            </div>
            <button
              onClick={() => alert("Pour installer la PWA, cliquez sur le menu de votre navigateur et sélectionnez 'Ajouter à l'écran d'accueil'.")}
              className="bg-white text-[#ba0030] font-black px-4 py-2.5 rounded-2xl text-xs shadow-xs hover:bg-slate-100 transition-all flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <Download className="w-4 h-4 text-[#ba0030]" />
              <span>Télécharger l'Application PWA</span>
            </button>
          </div>

          {/* Contact Form & Org Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-4">
              <h3 className="text-base font-black text-[#1b1b1b]">Formulaire de Contact</h3>

              {contactSubmitted ? (
                <div className="bg-[#e6f7f0] border border-[#00875a] text-[#00875a] p-4 rounded-2xl text-xs font-bold text-center flex items-center justify-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00875a] shrink-0" />
                  <span>Votre message a été envoyé à l'équipe d'organisation UNFPA Sénégal.</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Votre Nom complet"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Adresse Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Sujet"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097]"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Votre message..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#006097] text-white font-extrabold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2"
                  >
                    <span>Envoyer le Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact Coordinates */}
            <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-black text-[#1b1b1b] mb-3">Secrétariat UNFPA Sénégal</h3>
                <div className="space-y-3 text-xs text-[#404851]">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-[#006097] mt-0.5" />
                    <span>Immeuble Alwar, Route des Almadies, Dakar, Sénégal</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-[#00875a]" />
                    <span>+221 33 869 97 97</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-[#ba0030]" />
                    <span>senegal.office@unfpa.org</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e2e2e2] space-y-2">
                <p className="text-[11px] font-bold text-[#707882]">Prêt à participer à la randonnée ?</p>
                <button
                  onClick={onNavigateToRegister}
                  className="w-full bg-[#00875a] text-white font-extrabold py-3 px-4 rounded-2xl text-xs shadow-xs"
                >
                  S'inscrire Maintenant
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
        </motion.div>
      </AnimatePresence>

      {/* Modal Prompt when visitor tries to validate checkpoint */}
      {showLoginPromptModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-[#fff3f5] text-[#ba0030] rounded-full flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-[#1b1b1b]">Connexion Requise</h3>
              <p className="text-xs text-[#404851]">
                Seuls les participants inscrits avec un badge numérique peuvent valider les checkpoints et accumuler des points XP.
              </p>
            </div>
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setShowLoginPromptModal(false);
                  onNavigateToRegister();
                }}
                className="w-full bg-[#006097] text-white font-extrabold py-3 rounded-2xl text-xs"
              >
                Créer un compte gratuitement
              </button>
              <button
                onClick={() => {
                  setShowLoginPromptModal(false);
                  onNavigateToLogin();
                }}
                className="w-full bg-[#f3f3f3] text-[#1b1b1b] font-extrabold py-2.5 rounded-2xl text-xs"
              >
                J'ai déjà un compte
              </button>
              <button
                onClick={() => setShowLoginPromptModal(false)}
                className="text-[11px] text-[#707882] font-semibold underline"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Theme Detail Modal (SR, VBG, ODD) */}
      <AnimatePresence>
        {selectedThemeModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#e2e2e2] space-y-0"
            >
              {/* Header color bar based on theme */}
              <div
                className={`h-2.5 w-full ${
                  selectedThemeModal === 'sr'
                    ? 'bg-gradient-to-r from-[#006097] to-[#00a3e0]'
                    : selectedThemeModal === 'vbg'
                    ? 'bg-gradient-to-r from-[#ba0030] to-[#e11d48]'
                    : 'bg-gradient-to-r from-[#00875a] to-[#10b981]'
                }`}
              />

              <div className="p-6 space-y-4">
                {/* Modal Title & Close Button */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
                        selectedThemeModal === 'sr'
                          ? 'bg-[#006097]'
                          : selectedThemeModal === 'vbg'
                          ? 'bg-[#ba0030]'
                          : 'bg-[#00875a]'
                      }`}
                    >
                      {selectedThemeModal === 'sr' && <HeartPulse className="w-6 h-6 animate-pulse" />}
                      {selectedThemeModal === 'vbg' && <ShieldAlert className="w-6 h-6" />}
                      {selectedThemeModal === 'odd' && <Globe className="w-6 h-6" />}
                    </div>
                    <div>
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          selectedThemeModal === 'sr'
                            ? 'bg-[#e6f3fa] text-[#006097]'
                            : selectedThemeModal === 'vbg'
                            ? 'bg-[#fff3f5] text-[#ba0030]'
                            : 'bg-[#e6f7f0] text-[#00875a]'
                        }`}
                      >
                        {selectedThemeModal === 'sr' && 'ODD 3 & 5 • Santé & Droits'}
                        {selectedThemeModal === 'vbg' && 'Tolérance Zéro • Protection 24/7'}
                        {selectedThemeModal === 'odd' && 'Agenda 2030 • 17 Défis Nationaux'}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-[#1b1b1b] mt-0.5">
                        {selectedThemeModal === 'sr' && 'Santé Reproductive des Jeunes'}
                        {selectedThemeModal === 'vbg' && 'Lutte contre les VBG & Protection'}
                        {selectedThemeModal === 'odd' && 'Les 17 ODD au Sénégal'}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedThemeModal(null)}
                    className="w-8 h-8 rounded-full bg-[#f3f3f3] hover:bg-[#e2e2e2] text-[#404851] flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Content description & key bullet points */}
                {selectedThemeModal === 'sr' && (
                  <div className="space-y-3 text-xs text-[#404851] leading-relaxed">
                    <p>
                      La <strong>Santé Reproductive (SR)</strong> est un pilier fondamental du bien-être et de l'autonomisation des jeunes. Lors de la <em>UNFPA Connected Walk</em>, des stands de sensibilisation et de dépistage anonyme et gratuit sont installés tout au long du parcours.
                    </p>

                    <div className="bg-[#e6f3fa] border border-[#006097]/20 p-3.5 rounded-2xl space-y-2 text-[#006097]">
                      <h4 className="font-extrabold text-xs flex items-center space-x-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Services & Avantages durant l'événement :</span>
                      </h4>
                      <ul className="space-y-1 text-[11px] font-medium text-[#1b1b1b]">
                        <li className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-[#00875a] shrink-0" />
                          <span>Dépistage gratuit et orientation vers les Centres Conseil Ados (CCA).</span>
                        </li>
                        <li className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-[#00875a] shrink-0" />
                          <span>Quiz thématique ODD 3 pour tester vos connaissances et gagner 50 XP.</span>
                        </li>
                        <li className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-[#00875a] shrink-0" />
                          <span>Distribution de kits d'information et d'hygiène de l'UNFPA.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {selectedThemeModal === 'vbg' && (
                  <div className="space-y-3 text-xs text-[#404851] leading-relaxed">
                    <p>
                      La lutte contre les <strong>Violences Basées sur le Genre (VBG)</strong> exige la mobilisation de tous. L'UNFPA et ses partenaires déploient des dispositifs d'alerte, de prise en charge psychosociale et juridique pour briser le silence.
                    </p>

                    <div className="bg-[#fff3f5] border border-[#ba0030]/20 p-3.5 rounded-2xl space-y-2">
                      <div className="flex items-center space-x-2 text-[#ba0030] font-black text-xs">
                        <Phone className="w-4 h-4 animate-bounce" />
                        <span>Numéro Vert Gratuit d'Urgence : 116</span>
                      </div>
                      <p className="text-[11px] text-[#404851]">
                        Disponible 24h/24, 7j/7, gratuit et anonyme sur tout le territoire sénégalais pour signaler ou recevoir de l'aide.
                      </p>
                      <ul className="space-y-1 text-[11px] font-medium text-[#1b1b1b] pt-1">
                        <li className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-[#ba0030] shrink-0" />
                          <span>Assistance psychosociale et accompagnement confidentiel.</span>
                        </li>
                        <li className="flex items-center space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-[#ba0030] shrink-0" />
                          <span>Sensibilisation contre les mariages d'enfants et les Mutilations Génitales.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {selectedThemeModal === 'odd' && (
                  <div className="space-y-3 text-xs text-[#404851] leading-relaxed">
                    <p>
                      Les <strong>17 Objectifs de Développement Durable</strong> constituent la feuille de route universelle pour un avenir durable à l'horizon 2030.
                    </p>

                    <div className="bg-[#e6f7f0] border border-[#00875a]/20 p-3.5 rounded-2xl space-y-2">
                      <h4 className="font-extrabold text-xs text-[#00875a] flex items-center space-x-1.5">
                        <Trophy className="w-3.5 h-3.5 text-[#ffba4b]" />
                        <span>Parcours Connecté des 17 ODD :</span>
                      </h4>
                      <p className="text-[11px] text-[#404851]">
                        Chaque kilomètre de la marche abrite des checkpoints interactifs avec QR codes. Répondez aux QCM, relevez les défis régionaux et accumulez des points XP pour propulser votre région en haut du podium !
                      </p>
                    </div>
                  </div>
                )}

                {/* Actions bottom */}
                <div className="pt-3 border-t border-[#e2e2e2] flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedThemeModal(null);
                      onNavigateToRegister();
                    }}
                    className="flex-1 bg-[#006097] hover:bg-[#004e7c] text-white font-black py-3 px-4 rounded-2xl text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                  >
                    <span>Participer & S'inscrire</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedThemeModal(null)}
                    className="bg-[#f3f3f3] hover:bg-[#e2e2e2] text-[#1b1b1b] font-bold py-3 px-4 rounded-2xl text-xs transition-colors"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
