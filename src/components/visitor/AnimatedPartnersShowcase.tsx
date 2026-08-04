import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  X,
  ShieldCheck,
  Award,
  CheckCircle2,
  ExternalLink,
  HeartPulse,
  Flame,
  Users2,
  Building2,
  Globe2,
  ChevronRight
} from 'lucide-react';

/* =========================================================================
   AUTHENTIC HIGH-FIDELITY PARTNER LOGOS / EMBLEMS (SVG)
   ========================================================================= */

// 1. UNFPA Official Style Emblem (UN Olive Branches + Globe + Brand Mark)
export const UNFPALogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="48" fill="#006097" />
    <circle cx="50" cy="50" r="45" stroke="white" strokeOpacity="0.25" strokeWidth="1.5" />
    {/* Stylized UN Olive Branches */}
    <path
      d="M26 64C24 50 30 38 42 32C41 38 38 48 32 54C28 58 26 64 26 64Z"
      fill="white"
      fillOpacity="0.9"
    />
    <path
      d="M74 64C76 50 70 38 58 32C59 38 62 48 68 54C72 58 74 64 74 64Z"
      fill="white"
      fillOpacity="0.9"
    />
    <path
      d="M32 72C28 62 33 50 44 46C42 52 40 60 36 65C34 68 32 72 32 72Z"
      fill="white"
      fillOpacity="0.75"
    />
    <path
      d="M68 72C72 62 67 50 56 46C58 52 60 60 64 65C66 68 68 72 68 72Z"
      fill="white"
      fillOpacity="0.75"
    />
    {/* Central Globe & Latitude Grid */}
    <circle cx="50" cy="46" r="16" stroke="white" strokeWidth="2.5" fill="#004b77" />
    <ellipse cx="50" cy="46" rx="8" ry="16" stroke="white" strokeWidth="1.5" fill="none" />
    <line x1="34" y1="46" x2="66" y2="46" stroke="white" strokeWidth="1.5" />
    <line x1="37" y1="39" x2="63" y2="39" stroke="white" strokeWidth="1" strokeOpacity="0.8" />
    <line x1="37" y1="53" x2="63" y2="53" stroke="white" strokeWidth="1" strokeOpacity="0.8" />
    {/* Bottom UNFPA Lettermark */}
    <rect x="22" y="74" width="56" height="15" rx="4" fill="#ffba4b" />
    <text
      x="50"
      y="85"
      textAnchor="middle"
      fill="#003757"
      fontSize="10"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="0.08em"
    >
      UNFPA
    </text>
  </svg>
);

// 2. République du Sénégal - Ministère de la Jeunesse (Senegal National Seal)
export const SenegalGovLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer Crest Ring with Senegal Tricolor Border */}
    <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#00875a" strokeWidth="2" />
    <circle cx="50" cy="50" r="44" fill="#f8fafc" />
    {/* National Flag Ribbon Arc */}
    <path d="M18 36 Q 50 20 82 36" stroke="#00875a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M22 41 Q 50 27 78 41" stroke="#ffba4b" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M26 46 Q 50 34 74 46" stroke="#ba0030" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Central Baobab & Star of Senegal */}
    <polygon
      points="50,22 53,30 61,30 55,35 57,43 50,38 43,43 45,35 39,30 47,30"
      fill="#00875a"
    />
    {/* Majestic Baobab Tree Silhouette */}
    <path
      d="M47 70 C47 62 44 56 42 54 C46 55 48 57 50 56 C52 57 54 55 58 54 C56 56 53 62 53 70 Z"
      fill="#00875a"
    />
    <circle cx="50" cy="52" r="7" fill="#00875a" />
    <circle cx="44" cy="50" r="5" fill="#00875a" />
    <circle cx="56" cy="50" r="5" fill="#00875a" />
    <circle cx="50" cy="46" r="4" fill="#00875a" />
    {/* Republic Motto Banner */}
    <rect x="14" y="74" width="72" height="15" rx="4" fill="#00875a" />
    <text
      x="50"
      y="84.5"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="7.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="0.04em"
    >
      MINISTÈRE JEUNESSE
    </text>
  </svg>
);

// 3. CNOSS Sénégal - Olympic Committee & Dakar 2026 Emblem
export const CNOSSLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#e07a00" strokeWidth="2" />
    <circle cx="50" cy="50" r="44" fill="#fffdfa" />
    {/* Olympic Flame Torch */}
    <path
      d="M48 20 C48 20 54 26 50 32 C54 28 58 32 54 38 C58 36 60 40 56 44 C53 47 47 47 44 44 C40 40 43 33 46 30 C43 32 42 27 48 20 Z"
      fill="url(#olympicFlameGrad)"
    />
    {/* Torch Handle */}
    <path d="M47 44 L53 44 L51 55 L49 55 Z" fill="#e07a00" />
    {/* 5 Olympic Rings Interlinked */}
    <g strokeWidth="2" fill="none">
      {/* Top 3: Blue, Black, Red */}
      <circle cx="34" cy="62" r="7" stroke="#0081C8" />
      <circle cx="50" cy="62" r="7" stroke="#111827" />
      <circle cx="66" cy="62" r="7" stroke="#EE334E" />
      {/* Bottom 2: Yellow, Green */}
      <circle cx="42" cy="68" r="7" stroke="#FCB131" />
      <circle cx="58" cy="68" r="7" stroke="#00A651" />
    </g>
    {/* Bottom Dakar 2026 Tag */}
    <rect x="18" y="78" width="64" height="13" rx="3.5" fill="#e07a00" />
    <text
      x="50"
      y="87.5"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="7.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="0.06em"
    >
      CNOSS • DAKAR 2026
    </text>
    <defs>
      <linearGradient id="olympicFlameGrad" x1="40" y1="20" x2="60" y2="45" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffba4b" />
        <stop offset="0.6" stopColor="#e07a00" />
        <stop offset="1" stopColor="#ba0030" />
      </linearGradient>
    </defs>
  </svg>
);

// 4. CNJS - Conseil National de la Jeunesse du Sénégal (Youth Solidarity Emblem)
export const CNJSLogo: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="#ba0030" strokeWidth="2" />
    <circle cx="50" cy="50" r="44" fill="#fffafa" />
    {/* Laurel Wreath */}
    <path
      d="M24 55 C22 42 28 32 38 27 C37 32 35 40 30 45 Z"
      fill="#ba0030"
      fillOpacity="0.85"
    />
    <path
      d="M76 55 C78 42 72 32 62 27 C63 32 65 40 70 45 Z"
      fill="#ba0030"
      fillOpacity="0.85"
    />
    {/* 3 Unified Youth Silhouettes holding hands */}
    {/* Center Youth */}
    <circle cx="50" cy="38" r="4" fill="#ba0030" />
    <path d="M45 46 C45 44 47 43 50 43 C53 43 55 44 55 46 L55 58 L45 58 Z" fill="#ba0030" />
    {/* Left Youth */}
    <circle cx="39" cy="42" r="3.5" fill="#00875a" />
    <path d="M34 49 C34 47 36 46 39 46 C42 46 44 47 44 49 L44 58 L34 58 Z" fill="#00875a" />
    {/* Right Youth */}
    <circle cx="61" cy="42" r="3.5" fill="#ffba4b" />
    <path d="M56 49 C56 47 58 46 61 46 C64 46 66 47 66 49 L66 58 L56 58 Z" fill="#ffba4b" />
    {/* Connected Hands Arc */}
    <path d="M36 52 Q 50 56 64 52" stroke="#ba0030" strokeWidth="2" strokeLinecap="round" fill="none" />
    {/* Star of Youth */}
    <polygon
      points="50,22 51.5,26 55,26 52,28.5 53.5,32.5 50,30 46.5,32.5 48,28.5 45,26 48.5,26"
      fill="#ffba4b"
    />
    {/* Bottom CNJS Senegal Banner */}
    <rect x="18" y="74" width="64" height="15" rx="4" fill="#ba0030" />
    <text
      x="50"
      y="84.5"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="8"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="0.08em"
    >
      CNJS SÉNÉGAL
    </text>
  </svg>
);

/* =========================================================================
   STRUCTURED PARTNERS DATA
   ========================================================================= */

export interface PartnerItem {
  id: string;
  name: string;
  subtitle: string;
  roleTitle: string;
  category: string;
  LogoComponent: React.FC<{ className?: string }>;
  primaryColor: string;
  accentBg: string;
  borderHover: string;
  badgeBg: string;
  badgeText: string;
  summary: string;
  detailedMission: string;
  impactMetrics: { value: string; label: string };
  commitments: string[];
}

export const PARTNERS_DATA: PartnerItem[] = [
  {
    id: 'unfpa',
    name: 'UNFPA Sénégal',
    subtitle: 'Fonds des Nations Unies pour la Population',
    roleTitle: 'Organisation Leader & Santé Reproductive',
    category: 'Nations Unies',
    LogoComponent: UNFPALogo,
    primaryColor: '#006097',
    accentBg: 'bg-[#f0f8fc]',
    borderHover: 'hover:border-[#006097]',
    badgeBg: 'bg-sky-50 text-[#006097] border-sky-200',
    badgeText: 'Nations Unies',
    summary: 'Directeur de file pour les droits reproductifs, l’égalité des genres et l’atteinte des 3 Zéros 2030.',
    detailedMission:
      'L’UNFPA est l’agence directrice des Nations Unies chargée de la santé sexuelle et reproductive, de l’autonomisation des adolescentes et de l’élimination des violences basées sur le genre au Sénégal.',
    impactMetrics: { value: '3 Zéros', label: 'Objectif Mondial 2030' },
    commitments: [
      'Accès universel et gratuit aux informations et soins de Santé Reproductive (SR)',
      'Élimination des Violences Basées sur le Genre (VBG) et appui à la Ligne Verte 116',
      'Mobilisation de la jeunesse pour les 17 Objectifs de Développement Durable (ODD)'
    ]
  },
  {
    id: 'min-jeunesse',
    name: 'Ministère de la Jeunesse',
    subtitle: 'République du Sénégal',
    roleTitle: 'Tutelle Gouvernementale & Civisme',
    category: 'Gouvernement',
    LogoComponent: SenegalGovLogo,
    primaryColor: '#00875a',
    accentBg: 'bg-[#f0faf4]',
    borderHover: 'hover:border-[#00875a]',
    badgeBg: 'bg-emerald-50 text-[#00875a] border-emerald-200',
    badgeText: 'Gouvernement',
    summary: 'Coordination des politiques publiques pour la formation, le sport citoyen et l’engagement des jeunes.',
    detailedMission:
      'Le Ministère de la Jeunesse et des Sports impulse la stratégie nationale d’inclusion, favorisant la citoyenneté active, l’entrepreneuriat éco-responsable et l’animation territoriale à travers les 14 régions.',
    impactMetrics: { value: '14 Régions', label: 'Mobilisation Territoriale' },
    commitments: [
      'Encadrement civique et logistique des grands rassemblements de jeunesse',
      'Promotion des Centres Conseil Ados (CCA) et des foyers de jeunes',
      'Accompagnement de l’insertion socio-professionnelle et sportive'
    ]
  },
  {
    id: 'cnoss',
    name: 'Comité Olympique (CNOSS)',
    subtitle: 'CNOSS Sénégal • Dakar 2026',
    roleTitle: 'Sport, Santé & Esprit Olympique',
    category: 'Sport & Olympisme',
    LogoComponent: CNOSSLogo,
    primaryColor: '#e07a00',
    accentBg: 'bg-[#fffaf0]',
    borderHover: 'hover:border-amber-500',
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
    badgeText: 'Dakar 2026',
    summary: 'Promotion des valeurs olympiques, de la condition physique et cap sur les JOJ Dakar 2026.',
    detailedMission:
      'Le CNOSS fédère le mouvement sportif national, préparant l’accueil historique des Jeux Olympiques de la Jeunesse Dakar 2026 et valorisant le sport comme levier de santé publique et de cohésion sociale.',
    impactMetrics: { value: 'JOJ 2026', label: 'Jeux Olympiques Jeunesse' },
    commitments: [
      'Encadrement technique de la randonnée pédestre et des échauffements collectifs',
      'Sensibilisation aux valeurs de l’Olympisme : Excellence, Respect, Amitié',
      'Inclusion des athlètes et fédérations dans le plaidoyer pour les ODD'
    ]
  },
  {
    id: 'cnjs',
    name: 'Conseil National Jeunesse',
    subtitle: 'CNJS Sénégal',
    roleTitle: 'Société Civile & Mouvements Jeunes',
    category: 'Société Civile',
    LogoComponent: CNJSLogo,
    primaryColor: '#ba0030',
    accentBg: 'bg-[#fff5f7]',
    borderHover: 'hover:border-rose-500',
    badgeBg: 'bg-rose-50 text-[#ba0030] border-rose-200',
    badgeText: 'Société Civile',
    summary: 'Fédération démocratique des mouvements associatifs et pairs-éducateurs du Sénégal.',
    detailedMission:
      'Le CNJS est l’organe faîtier représentant des millions de jeunes sénégalais. Il anime les cellules de quartier et départementales pour le plaidoyer et l’action communautaire de proximité.',
    impactMetrics: { value: '500+ Clubs', label: 'Réseau Associatif Actif' },
    commitments: [
      'Déploiement des pairs-éducateurs pour animer les 17 checkpoints ODD',
      'Sensibilisation directe des jeunes sur la santé et les droits humains',
      'Porte-voix des propositions citoyennes auprès des institutions'
    ]
  }
];

/* =========================================================================
   MAIN COMPONENT
   ========================================================================= */

export const AnimatedPartnersShowcase: React.FC = () => {
  const [activePartner, setActivePartner] = useState<PartnerItem | null>(null);

  return (
    <div className="bg-white rounded-3xl border border-[#e2e8f0] p-5 sm:p-7 shadow-sm space-y-6 relative overflow-hidden">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-[#006097]/5 via-[#00875a]/5 to-transparent rounded-bl-full pointer-events-none" />

      {/* Header with Clear Copy */}
      <div className="text-center space-y-1.5 relative z-10 max-w-2xl mx-auto">
        <h3 className="text-lg sm:text-xl font-black text-[#1b1b1b] tracking-tight">
          Nos Partenaires Institutionnels & Stratégiques
        </h3>

        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
          Une coalition unie pour la santé des jeunes, l'égalité des genres et les 17 Objectifs de Développement Durable
        </p>
      </div>

      {/* 4-Column / 2-Column High-Impact Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 relative z-10">
        {PARTNERS_DATA.map((partner, idx) => {
          const LogoComp = partner.LogoComponent;

          return (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setActivePartner(partner)}
              className={`${partner.accentBg} rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-slate-200/80 ${partner.borderHover} shadow-2xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden`}
            >
              <div className="space-y-3.5">
                {/* Header Row: Authentic SVG Logo + Title + Category Pill */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white p-1 shadow-sm border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:rotate-1 transition-transform">
                      <LogoComp className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-black text-[#0f172a] group-hover:text-[#006097] transition-colors leading-snug truncate">
                        {partner.name}
                      </h4>
                      <p className="text-[11px] font-semibold text-[#64748b] truncate">
                        {partner.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border shrink-0 ${partner.badgeBg}`}
                  >
                    {partner.badgeText}
                  </span>
                </div>

                {/* Summary / Mission Preview */}
                <p className="text-xs text-[#334155] leading-relaxed line-clamp-2">
                  {partner.summary}
                </p>
              </div>

              {/* Bottom Row: Key Metric Badge & "Voir détails" CTA */}
              <div className="pt-3 mt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5">
                  <span
                    className="font-black text-xs px-2 py-0.5 rounded-md bg-white border border-slate-200/80 shadow-2xs"
                    style={{ color: partner.primaryColor }}
                  >
                    {partner.impactMetrics.value}
                  </span>
                  <span className="text-[11px] text-[#64748b] font-medium hidden xs:inline">
                    {partner.impactMetrics.label}
                  </span>
                </div>

                <div
                  className="flex items-center space-x-1 font-black text-[11px] group-hover:translate-x-1 transition-transform"
                  style={{ color: partner.primaryColor }}
                >
                  <span>Détails & Rôle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Partner Detail Full Modal */}
      <AnimatePresence>
        {activePartner && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Banner Header */}
              <div
                className="p-5 sm:p-6 text-white flex items-center justify-between relative overflow-hidden"
                style={{ backgroundColor: activePartner.primaryColor }}
              >
                <div className="flex items-center space-x-3.5 relative z-10 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md flex items-center justify-center shrink-0">
                    <activePartner.LogoComponent className="w-full h-full" />
                  </div>
                  <div className="min-w-0">
                    <span className="bg-white/20 text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border border-white/30 inline-block mb-1">
                      {activePartner.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                      {activePartner.name}
                    </h3>
                    <p className="text-xs text-white/90 font-medium truncate">
                      {activePartner.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActivePartner(null)}
                  className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/15 transition-colors shrink-0 relative z-10 cursor-pointer"
                  title="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body Content */}
              <div className="p-5 sm:p-6 space-y-4 overflow-y-auto no-scrollbar text-xs sm:text-sm text-[#1e293b]">
                {/* Metric Spotlight */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider block">
                      Repère Stratégique
                    </span>
                    <span className="text-sm sm:text-base font-black text-[#0f172a]">
                      {activePartner.impactMetrics.label}
                    </span>
                  </div>
                  <span
                    className="text-base sm:text-lg font-black px-3 py-1 rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: activePartner.primaryColor }}
                  >
                    {activePartner.impactMetrics.value}
                  </span>
                </div>

                {/* Detailed Mission Description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#64748b]">
                    Mandat & Rôle dans l'événement
                  </h4>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed bg-[#f8fafc] p-4 rounded-2xl border border-slate-200/80">
                    {activePartner.detailedMission}
                  </p>
                </div>

                {/* Strategic Commitments */}
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#64748b]">
                    Engagements pour la Marche Connectée
                  </h4>
                  <div className="space-y-2">
                    {activePartner.commitments.map((c, cIdx) => (
                      <div
                        key={cIdx}
                        className="flex items-start space-x-2.5 bg-[#f8fafc] p-3 rounded-xl border border-slate-200 text-xs text-[#0f172a]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: activePartner.primaryColor }}
                        />
                        <span className="font-semibold leading-snug">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Bar */}
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#64748b]">
                  Partenaire officiel UNFPA Connected Walk
                </span>
                <button
                  onClick={() => setActivePartner(null)}
                  className="px-5 py-2 rounded-xl text-xs font-black text-white shadow-sm hover:opacity-95 transition-all cursor-pointer"
                  style={{ backgroundColor: activePartner.primaryColor }}
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

