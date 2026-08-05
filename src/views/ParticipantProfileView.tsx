import React, { useState } from 'react';
import {
  User, Edit, Download, Share2, ShieldCheck, Leaf, CheckCircle2, Save, Camera,
  ZoomIn, Trophy, Flame, Sparkles, MapPin, Building, Flag, PhoneCall, Award,
  ArrowRight, QrCode, HeartPulse, Check, RefreshCw, X, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticipantRecord } from '../offline/database';
import { offlineService } from '../features/offline/services/offline.service';
import { BrandedParticipantQRCode } from '../components/BrandedParticipantQRCode';
import { BadgeQRModal } from '../components/BadgeQRModal';

interface ParticipantProfileViewProps {
  participant: ParticipantRecord;
  onUpdateParticipant: (updated: ParticipantRecord) => void;
  onNavigateToPassport: () => void;
  onLogout?: () => void;
}

export const ParticipantProfileView: React.FC<ParticipantProfileViewProps> = ({
  participant,
  onUpdateParticipant,
  onNavigateToPassport,
  onLogout,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [fullName, setFullName] = useState(participant.fullName);
  const [region, setRegion] = useState(participant.region);
  const [youthStructure, setYouthStructure] = useState(participant.youthStructure);
  const [teamName, setTeamName] = useState(participant.teamName || 'Dakar Jeunes');
  const [clubName, setClubName] = useState(participant.clubName || 'Club ODD Sénégal');
  const [selectedAvatar, setSelectedAvatar] = useState(
    participant.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'
  );
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const avatarsList = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=250&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=250&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=250&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=250&auto=format&fit=crop',
  ];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ParticipantRecord = {
      ...participant,
      fullName: fullName.trim(),
      region,
      youthStructure: youthStructure.trim(),
      teamName: teamName.trim(),
      clubName: clubName.trim(),
      avatarUrl: selectedAvatar,
    };

    await offlineService.saveParticipant(updated);
    onUpdateParticipant(updated);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(participant.idCode);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2500);
  };

  const completedCount = participant.completedCheckpoints?.length || 1;

  return (
    <div className="max-w-xl mx-auto px-3.5 sm:px-4 py-4 space-y-4 no-scrollbar">
      {/* Top Header Card with Title & Actions */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Mon Profil & Badge</h1>
            <span className="bg-[#ffba4b]/20 text-[#8c5200] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#ffba4b]/40 uppercase">
              Officiel
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Identifiant d'émargement & carte de citoyen randonneur
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`text-xs font-black px-3.5 py-1.5 rounded-2xl flex items-center space-x-1.5 transition-all shadow-xs cursor-pointer ${
            isEditing
              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              : 'bg-[#006097] hover:bg-[#007abd] text-white shadow-[#006097]/20'
          }`}
        >
          <Edit className="w-3.5 h-3.5" />
          <span>{isEditing ? 'Annuler' : 'Modifier'}</span>
        </button>
      </div>

      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#e6f7f0] border border-[#00875a]/40 text-[#00875a] p-3 rounded-2xl text-xs font-black flex items-center space-x-2 shadow-xs"
        >
          <CheckCircle2 className="w-4 h-4 text-[#00875a] shrink-0" />
          <span>Profil mis à jour avec succès et sauvegardé hors-ligne !</span>
        </motion.div>
      )}

      {/* 💳 OFFICIAL HOLOGRAPHIC BADGE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-linear-to-br from-[#004e7c] via-[#006097] to-[#00875a] rounded-3xl p-5 text-white shadow-xl overflow-hidden border border-white/20"
      >
        {/* Glow textures */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#ffba4b]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* Header of Badge */}
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center space-x-2">
              <span className="text-base">🇸🇳</span>
              <span className="text-xs font-black tracking-wider uppercase text-amber-300">
                UNFPA SÉNÉGAL • ECOTREK 2026
              </span>
            </div>
            <span className="bg-emerald-500/90 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full border border-white/20">
              Badge Actif ✓
            </span>
          </div>

          {/* Body: Photo, Name, ID & Team */}
          <div className="flex items-center space-x-4">
            <div className="relative shrink-0">
              <img
                src={selectedAvatar}
                alt={participant.fullName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-300 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-[#006097] flex items-center justify-center text-[9px] font-bold text-white shadow-xs">
                ✓
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <h2 className="text-lg sm:text-xl font-black text-white truncate tracking-tight">
                {participant.fullName}
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-black text-amber-300 bg-black/30 px-2 py-0.5 rounded-lg border border-white/10">
                  {participant.idCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="text-[10px] text-white/80 hover:text-white underline cursor-pointer"
                >
                  {copySuccess ? 'Copié !' : 'Copier'}
                </button>
              </div>
              <p className="text-xs text-slate-200 font-semibold truncate">
                {teamName} • Région {participant.region}
              </p>
            </div>
          </div>

          {/* Quick Metrics Inside Badge */}
          <div className="grid grid-cols-3 gap-2 bg-black/25 backdrop-blur-md p-2.5 rounded-2xl border border-white/15 text-center">
            <div>
              <span className="text-[9px] text-amber-200 font-bold uppercase block">Score XP</span>
              <span className="text-sm font-black text-[#ffba4b]">{participant.xp} XP</span>
            </div>
            <div>
              <span className="text-[9px] text-emerald-200 font-bold uppercase block">ODD Validés</span>
              <span className="text-sm font-black text-emerald-300">{completedCount} / 17</span>
            </div>
            <div>
              <span className="text-[9px] text-sky-200 font-bold uppercase block">Rang</span>
              <span className="text-sm font-black text-sky-300">#8 Régional</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ✍️ EDIT FORM OR DETAIL VIEW */}
      {isEditing ? (
        <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-black text-slate-900 flex items-center space-x-1.5">
            <User className="w-4 h-4 text-[#006097]" />
            <span>Modifier mes informations personnelles</span>
          </h2>

          {/* Avatar Selector Grid */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block">
              Sélectionnez votre Avatar Photo
            </label>
            <div className="grid grid-cols-6 gap-2 pt-1">
              {avatarsList.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedAvatar(url)}
                  className={`relative rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedAvatar === url ? 'border-[#006097] ring-2 ring-sky-300 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="Avatar" className="w-12 h-12 object-cover" />
                  {selectedAvatar === url && (
                    <div className="absolute inset-0 bg-[#006097]/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white drop-shadow-sm" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nom Complet</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-[#006097]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Région du Sénégal</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-[#006097]"
                >
                  {['Dakar', 'Thiès', 'Saint-Louis', 'Ziguinchor', 'Kaolack', 'Diourbel', 'Fatick', 'Kolda', 'Louga', 'Matam', 'Sédhiou', 'Tambacounda', 'Kaffrine', 'Kédougou'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom d'Équipe</label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-[#006097]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Structure de Jeunesse / Organisation</label>
              <input
                type="text"
                value={youthStructure}
                onChange={(e) => setYouthStructure(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-[#006097]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#006097] hover:bg-[#007abd] text-white font-black py-3 rounded-2xl text-xs flex items-center justify-center space-x-2 shadow-md shadow-[#006097]/20 cursor-pointer transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer et Synchroniser</span>
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          {/* QR Code & Émargement Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs text-center space-y-3">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                QR Code Individuel d'Émargement
              </span>
              <h3 className="text-sm font-black text-slate-900">
                Présentez ce QR Code aux Checkpoints ODD
              </h3>
            </div>

            <div className="flex justify-center py-1">
              <BrandedParticipantQRCode
                participant={participant}
                size={180}
                showScanBeam={true}
                showCenterAvatar={true}
                onZoom={() => setShowQrModal(true)}
              />
            </div>

            <p className="text-[11px] text-slate-500 font-semibold max-w-xs mx-auto">
              Chaque bénévole sur le terrain scanne ce QR Code pour valider votre présence et attribuer +150 XP instantanément.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => setShowQrModal(true)}
                className="w-full bg-[#006097] hover:bg-[#007abd] text-white font-black py-2.5 rounded-2xl text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                <span>Agrandir</span>
              </button>
              <button
                onClick={onNavigateToPassport}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-2.5 rounded-2xl text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer border border-slate-200"
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>Passeport</span>
              </button>
            </div>
          </div>

          {/* Badge QR Modal */}
          <BadgeQRModal
            isOpen={showQrModal}
            onClose={() => setShowQrModal(false)}
            participant={participant}
            onNavigateToPassport={() => {
              setShowQrModal(false);
              onNavigateToPassport();
            }}
          />

          {/* Assistance & Numéros Verts (SSR & VBG) */}
          <div className="bg-linear-to-r from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200/80 p-4 space-y-2.5">
            <div className="flex items-center space-x-2">
              <PhoneCall className="w-4 h-4 text-[#00875a]" />
              <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wider">
                Assistance & Lignes d'Écoute Gratuites Sénégal
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-2 text-left">
              <div className="bg-white/80 p-2.5 rounded-2xl border border-emerald-200">
                <span className="text-[10px] text-slate-500 font-bold block">Assistance VBG</span>
                <span className="text-sm font-black text-[#00875a]">Ligne 116</span>
                <span className="text-[9px] text-slate-500 font-medium block">Appel 100% gratuit 24h/7j</span>
              </div>
              <div className="bg-white/80 p-2.5 rounded-2xl border border-emerald-200">
                <span className="text-[10px] text-slate-500 font-bold block">Santé des Jeunes</span>
                <span className="text-sm font-black text-[#006097]">800 00 84 84</span>
                <span className="text-[9px] text-slate-500 font-medium block">Conseils SSR & Planning</span>
              </div>
            </div>
          </div>

          {/* Account Logout Button (Mobile Profile Best Practice) */}
          {onLogout && (
            <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs text-center space-y-2">
              <div className="text-[11px] text-slate-500 font-medium">
                Connecté avec le dossard <strong className="text-slate-800">{participant.idCode}</strong>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-black py-3 rounded-2xl text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-2xs"
              >
                <LogOut className="w-4 h-4 text-red-500" />
                <span>Se Déconnecter de la Session</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
