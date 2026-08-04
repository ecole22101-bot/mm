import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  UserCheck,
  Flame,
  Footprints,
  HeartPulse,
  Trophy,
  MapPin,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Info,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export interface AgendaStepItem {
  id: string;
  time: string;
  stepNumber: number;
  title: string;
  desc: string;
  tag: string;
  location: string;
  highlights: string[];
  icon: React.ElementType;
  accentColor: string;
  bgGradient: string;
  borderAccent: string;
  pillColor: string;
}

export const AGENDA_STEPS: AgendaStepItem[] = [
  {
    id: 'step-1',
    time: '07:30',
    stepNumber: 1,
    title: 'Accueil, Petit-Déjeuner & Émargement',
    desc: 'Rassemblement des équipes régionales des 14 régions du Sénégal et scan de vérification des Badges Numériques.',
    tag: 'Check-in & Badges',
    location: 'Monument de la Renaissance Africaine',
    highlights: [
      'Contrôle du QR Code du Badge Numérique sur la PWA',
      'Distribution du kit randonneur éco-responsable (gourde, t-shirt ODD, casquette)',
      'Installation des délégations régionales et briefing sécurité'
    ],
    icon: UserCheck,
    accentColor: '#006097',
    bgGradient: 'from-blue-500/10 via-sky-500/5 to-transparent',
    borderAccent: 'border-[#006097]/30 hover:border-[#006097]',
    pillColor: 'bg-blue-50 text-[#006097] border-blue-200',
  },
  {
    id: 'step-2',
    time: '08:15',
    stepNumber: 2,
    title: "Cérémonie d'Ouverture & Échauffement",
    desc: 'Allocutions officielles de l’UNFPA, du Ministère de la Jeunesse et séance d’échauffement collectif rythmée par les coachs CNOSS.',
    tag: 'Cérémonie & Fitness',
    location: 'Podium Central Renaissance',
    highlights: [
      'Discours d’ouverture sur l’autonomisation des jeunes et les 17 ODD',
      'Séance d’échauffement dynamique et étirements avec musique entraînante',
      'Prise de parole des Jeunes Ambassadeurs Santé Reproductive & VBG'
    ],
    icon: Flame,
    accentColor: '#00875a',
    bgGradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    borderAccent: 'border-[#00875a]/30 hover:border-[#00875a]',
    pillColor: 'bg-emerald-50 text-[#00875a] border-emerald-200',
  },
  {
    id: 'step-3',
    time: '09:00',
    stepNumber: 3,
    title: 'Top Départ de la Randonnée Connectée (17 km)',
    desc: 'Lancement du parcours citoyen des 17 checkpoints ODD. Validation QR Code en direct et déblocage des Quiz Olympiques.',
    tag: 'Marche & 17 ODD',
    location: 'Parcours Corniche Ouest & Monuments',
    highlights: [
      'Top départ officiel donné par les autorités et les sportifs olympiques',
      '17 bornes interactives réparties sur 17 km à scanner avec la caméra',
      'Quiz interactifs à chaque étape pour remporter 50 XP et monter au classement'
    ],
    icon: Footprints,
    accentColor: '#e07a00',
    bgGradient: 'from-amber-500/10 via-orange-500/5 to-transparent',
    borderAccent: 'border-amber-500/30 hover:border-amber-500',
    pillColor: 'bg-amber-50 text-amber-800 border-amber-300',
  },
  {
    id: 'step-4',
    time: '11:30',
    stepNumber: 4,
    title: 'Olympiades Jeunesse & Stands SR / Stop VBG',
    desc: 'Animations citoyennes, sensibilisation à la Santé Reproductive des ados, dépistage gratuit et focus sur le Numéro Vert 116.',
    tag: 'Santé Reproductive & 116',
    location: 'Village Jeunesse Esplanade',
    highlights: [
      'Stands Centres Conseil Ados (CCA) avec dépistage anonyme et gratuit',
      'Ateliers interactifs sur le consentement, l’hygiène menstruelle et la lutte contre les VBG',
      'Présentation du Numéro Vert 116 pour l’assistance d’urgence gratuite 24/7'
    ],
    icon: HeartPulse,
    accentColor: '#7c3aed',
    bgGradient: 'from-purple-500/10 via-indigo-500/5 to-transparent',
    borderAccent: 'border-purple-500/30 hover:border-purple-500',
    pillColor: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    id: 'step-5',
    time: '13:00',
    stepNumber: 5,
    title: 'Remise des Trophées, Diplômes & Clôture',
    desc: 'Consécration des meilleurs marcheurs individuels, couronnement de la région championne et concert de clôture.',
    tag: 'Podium & Diplômes',
    location: 'Esplanade UCAD 2 Dakar',
    highlights: [
      'Attribution des trophées aux 3 meilleurs randonneurs et au club le plus engagé',
      'Téléchargement immédiat du Certificat Officiel de Finisher signé UNFPA',
      'Prestation artistique et mot de clôture des partenaires stratégiques'
    ],
    icon: Trophy,
    accentColor: '#ba0030',
    bgGradient: 'from-rose-500/10 via-red-500/5 to-transparent',
    borderAccent: 'border-[#ba0030]/30 hover:border-[#ba0030]',
    pillColor: 'bg-rose-50 text-[#ba0030] border-rose-200',
  },
];

export const AnimatedAgendaTimeline: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<string | null>('step-3');

  const toggleStep = (id: string) => {
    setSelectedStepId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 sm:p-6 shadow-sm space-y-5 relative overflow-hidden">
      {/* Background Decorative Graphic */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-[#006097]/5 via-[#00875a]/5 to-transparent rounded-bl-full pointer-events-none" />

      {/* Header with Live Pulse and Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#f0f2f5] pb-4 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-tr from-[#006097] to-[#00875a] text-white flex items-center justify-center shadow-md">
              <Clock className="w-5 h-5" />
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ffba4b] border-2 border-white rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ffba4b] border-2 border-white rounded-full" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base sm:text-lg font-black text-[#1b1b1b] tracking-tight">
                Programme de la Journée
              </h3>
              <span className="bg-[#e6f3fa] text-[#006097] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-[#006097]/20">
                5 Temps Forts
              </span>
            </div>
            <p className="text-xs text-[#707882] font-medium">
              Chronologie officielle du rassemblement à la remise des trophées
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-bold text-[#006097] bg-[#f4f8fa] px-3 py-1.5 rounded-xl border border-[#d2e3fc] self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
          <span>Cliquez pour explorer chaque étape</span>
        </div>
      </div>

      {/* Interactive Animated Timeline */}
      <div className="relative ml-2 sm:ml-4 pl-6 sm:pl-8 space-y-4 pt-1">
        {/* Continuous Animated Vertical Timeline Line with Moving Glow */}
        <div className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-1 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="w-full bg-linear-to-b from-[#006097] via-[#00875a] to-[#ba0030]"
            initial={{ height: '0%' }}
            animate={{ height: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-0 left-0 w-full h-12 bg-linear-to-b from-transparent via-white to-transparent opacity-80"
            animate={{ y: ['-100%', '800%'] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
          />
        </div>

        {/* Step Items */}
        {AGENDA_STEPS.map((step, idx) => {
          const isSelected = selectedStepId === step.id;
          const IconComponent = step.icon;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="relative group"
            >
              {/* Timeline Pin Node with Interactive Pulse */}
              <button
                type="button"
                onClick={() => toggleStep(step.id)}
                className={`absolute -left-[31px] sm:-left-[39px] top-3.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 cursor-pointer z-10 ${
                  isSelected
                    ? 'bg-white shadow-md ring-4 ring-blue-100 scale-110'
                    : 'bg-[#f4f8fa] hover:bg-white hover:scale-105 shadow-xs'
                }`}
                style={{
                  borderColor: step.accentColor,
                  color: step.accentColor,
                }}
                aria-label={`Étape ${step.stepNumber} : ${step.title}`}
              >
                <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {/* Step Card Container */}
              <motion.div
                layout
                onClick={() => toggleStep(step.id)}
                whileHover={{ scale: 1.01, x: 2 }}
                whileTap={{ scale: 0.99 }}
                className={`rounded-2xl sm:rounded-3xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? `bg-linear-to-r ${step.bgGradient} bg-white shadow-md border-2`
                    : 'bg-[#fafbfc] hover:bg-white border-[#e2e2e2] shadow-2xs hover:shadow-xs'
                }`}
                style={{
                  borderColor: isSelected ? step.accentColor : undefined,
                }}
              >
                {/* Glow bar indicator on the left for active state */}
                {isSelected && (
                  <motion.div
                    layoutId="activeGlowBar"
                    className="absolute left-0 top-0 bottom-0 w-1.5"
                    style={{ backgroundColor: step.accentColor }}
                  />
                )}

                {/* Top Row: Time, Step Number, Tag, Expand Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center space-x-2">
                    <span
                      className="text-xs sm:text-sm font-black tracking-tight"
                      style={{ color: step.accentColor }}
                    >
                      {step.time}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full border shadow-2xs ${step.pillColor}`}
                    >
                      Étape {step.stepNumber}
                    </span>
                    <span className="text-[10px] font-extrabold text-[#707882] bg-white/80 px-2 py-0.5 rounded-md border border-[#e2e2e2] hidden sm:inline-block">
                      {step.tag}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs text-[#707882]">
                    <div className="flex items-center space-x-1 text-[11px] font-bold text-[#404851] bg-white/90 px-2 py-0.5 rounded-lg border border-[#e2e2e2]">
                      <MapPin className="w-3 h-3 text-[#ba0030]" />
                      <span className="truncate max-w-[130px] sm:max-w-none">{step.location}</span>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center transition-transform duration-300 ${
                        isSelected ? 'rotate-180 bg-white shadow-xs' : 'text-slate-400'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Title and Short Description */}
                <h4 className="text-xs sm:text-sm font-black text-[#1b1b1b] tracking-tight group-hover:text-[#006097] transition-colors">
                  {step.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[#404851] leading-relaxed mt-0.5">
                  {step.desc}
                </p>

                {/* Expandable Key Highlights Panel */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="mt-3.5 pt-3 border-t border-slate-200/80 space-y-2 overflow-hidden"
                    >
                      <div className="flex items-center space-x-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1b1b1b]">
                        <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
                        <span>Détails & Activités Clés :</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {step.highlights.map((highlight, hIdx) => (
                          <div
                            key={hIdx}
                            className="bg-white/90 border border-slate-200 rounded-xl p-2.5 shadow-2xs flex items-start space-x-2 text-[11px] text-[#1b1b1b] leading-tight"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: step.accentColor }}
                            />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
