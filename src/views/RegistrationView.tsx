import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Calendar,
  MapPin,
  Building,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  TreePine,
  Zap,
  Award,
  Footprints,
  ShieldCheck,
  Flame,
  Globe
} from 'lucide-react';
import { ParticipantRecord } from '../offline/database';

interface RegistrationViewProps {
  onRegisterSuccess: (participant: ParticipantRecord) => void;
  onNavigateToProfile: () => void;
  onNavigateToLogin?: () => void;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  onRegisterSuccess,
  onNavigateToProfile,
  onNavigateToLogin,
}) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [region, setRegion] = useState('');
  const [youthStructure, setYouthStructure] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const randomId = Math.floor(100 + Math.random() * 900);
    const newParticipant: ParticipantRecord = {
      id: `participant-${randomId}`,
      fullName: fullName.trim() || 'Papa Malick',
      age: parseInt(age) || 20,
      region: region || 'Dakar',
      youthStructure: youthStructure || 'Club Jeunesse ODD',
      idCode: `ODD-2026-00${randomId}`,
      xp: 1250,
      badges: ['Badge Numérique ODD', 'Inscrit ODD Trek'],
      completedCheckpoints: [1],
      registeredAt: new Date().toISOString(),
      synced: false,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onRegisterSuccess(newParticipant);
    }, 600);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-2 space-y-3.5 no-scrollbar overflow-hidden">
      {/* Top Header Brand Logo with Motion & Glow */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between pt-1 pb-0.5"
      >
        <div className="flex items-center space-x-2.5">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-8 h-8 rounded-xl bg-linear-to-br from-[#006097] to-[#00875a] text-white flex items-center justify-center font-extrabold shadow-md shadow-[#006097]/25 ring-2 ring-white"
          >
            <TreePine className="w-4.5 h-4.5 text-emerald-300" />
          </motion.div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xl font-black text-[#006097] tracking-tight">
                Eco<span className="text-[#1b1b1b]">Trek</span>
              </span>
              <span className="bg-[#ffba4b]/20 text-[#8c5200] text-[9px] font-black px-1.5 py-0.5 rounded-md border border-[#ffba4b]/40 uppercase tracking-wider">
                2026
              </span>
            </div>
            <p className="text-[10px] text-[#64748b] font-semibold -mt-0.5">
              UNFPA Sénégal • Marche Connectée ODD
            </p>
          </div>
        </div>

        <div className="inline-flex items-center space-x-1 bg-emerald-50 text-[#00875a] border border-[#00875a]/20 px-2.5 py-1 rounded-full text-[10px] font-extrabold shadow-2xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00875a] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00875a]" />
          </span>
          <span>Inscriptions Ouvertes</span>
        </div>
      </motion.div>

      {/* Hero Illustration Graphic Banner with Dynamic Animation & Atmospheric Depth */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ y: -2 }}
        className="relative rounded-3xl overflow-hidden border border-[#00875a]/30 shadow-lg bg-slate-900 min-h-[140px] sm:min-h-[150px] flex flex-col justify-between p-3.5 group"
      >
        {/* Animated Background Image with Subtle Breathing Zoom */}
        <motion.img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop"
          alt="EcoTrek Illustration"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Multi-tier Gradient Vignette Overlays */}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/25 z-0" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#006097]/10 to-[#00875a]/20 z-0 pointer-events-none" />

        {/* Ambient Glowing Orbs & Floating Fireflies Particles */}
        <motion.div
          className="absolute top-3 right-1/4 w-1.5 h-1.5 bg-[#ffba4b] rounded-full shadow-[0_0_10px_#ffba4b] z-1"
          animate={{ y: [0, -10, 0], opacity: [0.3, 1, 0.3], x: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-5 left-1/3 w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_12px_#34d399] z-1"
          animate={{ y: [0, 8, 0], opacity: [0.4, 0.9, 0.4], x: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
        />

        {/* Top Badges Row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          {/* Top Left: Glassmorphism Inscription Pill */}
          <div className="inline-flex items-center space-x-1.5 bg-black/40 hover:bg-black/50 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-white/25 shadow-sm transition-all">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <Footprints className="w-3 h-3 text-emerald-300" />
            <span>Inscription Participant</span>
          </div>

          {/* Top Right: High-Impact Glowing Radiant START Badge */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="relative inline-flex items-center space-x-1.5 bg-linear-to-r from-[#00875a] via-[#00a870] to-[#10b981] text-white text-[10px] font-black px-3 py-1 rounded-full shadow-[0_0_18px_rgba(0,168,112,0.6)] border border-emerald-300/50 uppercase tracking-wider overflow-hidden cursor-default"
          >
            {/* Shimmer Sweep Animation */}
            <motion.div
              className="absolute top-0 bottom-0 left-0 w-8 bg-linear-to-r from-transparent via-white/50 to-transparent"
              animate={{ x: ['-100%', '300%'] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
            />
            <Zap className="w-3 h-3 text-[#ffba4b] fill-[#ffba4b] animate-pulse" />
            <span className="tracking-widest">START</span>
          </motion.div>
        </div>

        {/* Bottom Overlay Content: Motivational Hook & Perk Chips */}
        <div className="relative z-10 space-y-1.5 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-black text-xs sm:text-sm tracking-tight flex items-center space-x-1.5 drop-shadow-sm">
              <span>Rejoins le Défi Randonnée des 17 ODD</span>
              <Sparkles className="w-3.5 h-3.5 text-[#ffba4b] shrink-0" />
            </h2>
            <span className="bg-[#ffba4b] text-[#1b1b1b] text-[9px] font-black px-2 py-0.5 rounded-full shadow-xs shrink-0 flex items-center space-x-1">
              <Award className="w-2.5 h-2.5" />
              <span>+1 250 XP</span>
            </span>
          </div>

          {/* Micro Highlight Chips */}
          <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
            <span className="bg-white/15 backdrop-blur-md text-white/95 text-[9px] font-bold px-2 py-0.5 rounded-md border border-white/20">
              📍 17 Checkpoints ODD
            </span>
            <span className="bg-white/15 backdrop-blur-md text-white/95 text-[9px] font-bold px-2 py-0.5 rounded-md border border-white/20">
              ⚡ 100% Offline-First
            </span>
            <span className="bg-white/15 backdrop-blur-md text-white/95 text-[9px] font-bold px-2 py-0.5 rounded-md border border-white/20">
              🏆 Badges & Diplôme
            </span>
          </div>
        </div>
      </motion.div>

      {/* Main Registration Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e2e2e2] shadow-md space-y-3">
        <div className="text-center space-y-0.5">
          <h1 className="text-xl font-black text-[#1b1b1b] tracking-tight">Inscription</h1>
          <p className="text-[11px] text-[#404851] max-w-xs mx-auto">
            Rejoignez l'aventure pour un monde plus durable.
          </p>
        </div>

        {/* Clean Progress Indicator Bar */}
        <div className="w-full bg-[#e2e2e2] h-1.5 rounded-full overflow-hidden">
          <div className="bg-[#006097] h-full w-1/2 rounded-full transition-all duration-500" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5">
          {/* Nom complet */}
          <div className="space-y-0.5">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
              Nom complet
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                <User className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Prénom Nom"
                required
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Âge */}
          <div className="space-y-0.5">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
              Âge
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Ex: 15"
                required
                min="10"
                max="35"
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Région */}
          <div className="space-y-0.5">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
              Région
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                required
                className="w-full pl-9 pr-8 py-2 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all appearance-none"
              >
                <option value="" disabled>Sélectionnez votre région</option>
                <option value="Dakar">Dakar</option>
                <option value="Thiès">Thiès</option>
                <option value="Saint-Louis">Saint-Louis</option>
                <option value="Ziguinchor">Ziguinchor</option>
                <option value="Diourbel">Diourbel</option>
                <option value="Kaolack">Kaolack</option>
                <option value="Louga">Louga</option>
                <option value="Fatick">Fatick</option>
                <option value="Kolda">Kolda</option>
                <option value="Matam">Matam</option>
                <option value="Kaffrine">Kaffrine</option>
                <option value="Kedougou">Kedougou</option>
                <option value="Sédhiou">Sédhiou</option>
                <option value="Tambacounda">Tambacounda</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#707882] absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          {/* Structure Jeunesse */}
          <div className="space-y-0.5">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
              Structure Jeunesse
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                <Building className="w-3.5 h-3.5" />
              </div>
              <select
                value={youthStructure}
                onChange={(e) => setYouthStructure(e.target.value)}
                required
                className="w-full pl-9 pr-8 py-2 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all appearance-none"
              >
                <option value="" disabled>Où participez-vous ?</option>
                <option value="Conseil National de la Jeunesse">Conseil National de la Jeunesse</option>
                <option value="Club Jeunesse ODD UNFPA">Club Jeunesse ODD UNFPA</option>
                <option value="Espace Jeunesse Régional">Espace Jeunesse Régional</option>
                <option value="Mouvement Éclaireuses et Éclaireurs">Mouvement Éclaireuses et Éclaireurs</option>
                <option value="Association Sportive et Culturelle">Association Sportive et Culturelle</option>
                <option value="Réseau des Jeunes Ambassadeurs">Réseau des Jeunes Ambassadeurs</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#707882] absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          {/* Submit Pill Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-3 bg-[#006097] hover:bg-[#007abd] active:scale-[0.98] text-white font-extrabold py-3 px-5 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all text-xs"
          >
            <span>{isSubmitting ? 'Incription en cours...' : "S'inscrire"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => {
              if (onNavigateToLogin) {
                onNavigateToLogin();
              } else {
                onNavigateToProfile();
              }
            }}
            className="text-[11px] font-bold text-[#404851] hover:text-[#006097]"
          >
            Déjà un compte ? <span className="text-[#006097] font-extrabold underline">Connectez-vous</span>
          </button>
        </div>
      </div>
    </div>
  );
};
