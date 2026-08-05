import React, { useState } from 'react';
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
  ShieldCheck,
  Sparkles,
  Sun,
  Award,
  QrCode,
  Globe,
  FileImage,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticipantRecord } from '../offline/database';
import { BrandedParticipantQRCode } from './BrandedParticipantQRCode';
import { generateFullVIPBadgeDataUrl, generateStandaloneHDQRCode } from '../utils/badgeDownloadHelper';

interface BadgeQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  participant: ParticipantRecord;
  onNavigateToPassport?: () => void;
}

export const BadgeQRModal: React.FC<BadgeQRModalProps> = ({
  isOpen,
  onClose,
  participant,
  onNavigateToPassport,
}) => {
  const [copied, setCopied] = useState(false);
  const [isHighBrightness, setIsHighBrightness] = useState(false);
  const [isDownloadingBadge, setIsDownloadingBadge] = useState(false);
  const [isDownloadingQR, setIsDownloadingQR] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState('');

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(participant.idCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadFullBadge = async () => {
    try {
      setIsDownloadingBadge(true);
      const dataUrl = await generateFullVIPBadgeDataUrl(participant);
      const downloadLink = document.createElement('a');
      downloadLink.href = dataUrl;
      downloadLink.download = `Badge_VIP_UNFPA_${participant.idCode}.png`;
      downloadLink.click();

      setDownloadNotice('Badge VIP officiel HD téléchargé avec succès !');
      setTimeout(() => setDownloadNotice(''), 4000);
    } catch (e) {
      console.error('Download error', e);
      setDownloadNotice('Erreur lors du téléchargement. Veuillez réessayer.');
      setTimeout(() => setDownloadNotice(''), 4000);
    } finally {
      setIsDownloadingBadge(false);
    }
  };

  const handleDownloadQRCodeOnly = async () => {
    try {
      setIsDownloadingQR(true);
      const dataUrl = await generateStandaloneHDQRCode(participant);
      const downloadLink = document.createElement('a');
      downloadLink.href = dataUrl;
      downloadLink.download = `QRCode_UNFPA_${participant.idCode}.png`;
      downloadLink.click();

      setDownloadNotice('QR Code Ultra HD téléchargé avec succès !');
      setTimeout(() => setDownloadNotice(''), 4000);
    } catch (e) {
      console.error('Download error', e);
      setDownloadNotice('Erreur lors du téléchargement.');
      setTimeout(() => setDownloadNotice(''), 4000);
    } finally {
      setIsDownloadingQR(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Mon Pass Officiel UNFPA - ${participant.fullName}`,
          text: `Je marche pour les ODD avec l'UNFPA Sénégal ! Mon ID Badge est ${participant.idCode} (${participant.xp} XP).`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      handleCopyCode();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 28, stiffness: 380 }}
          className={`relative max-w-sm w-full rounded-[28px] overflow-hidden shadow-2xl transition-all duration-300 ${
            isHighBrightness
              ? 'bg-white ring-8 ring-white'
              : 'bg-white border border-slate-200'
          }`}
        >
          {/* Top Senegal National Stripe Accent */}
          <div className="flex h-1.5 w-full">
            <div className="w-1/3 bg-[#00875a]" />
            <div className="w-1/3 bg-[#ffcc00]" />
            <div className="w-1/3 bg-[#ba0030]" />
          </div>

          {/* Header Banner */}
          <div className="relative bg-linear-to-br from-[#003b5c] via-[#006097] to-[#007a52] p-4 text-white text-center">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/25 hover:bg-black/45 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              aria-label="Fermer la boîte de dialogue"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Top Official Pill */}
            <div className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/30 text-[10px] font-black uppercase tracking-wider mb-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              <span>Pass Officiel Vérifié • ODD 2026</span>
            </div>

            <h3 className="text-lg font-black tracking-tight leading-tight">
              Badge Citoyen d'Émargement
            </h3>
            <p className="text-[11px] text-white/90 font-medium mt-0.5">
              Fonds des Nations Unies pour la Population (UNFPA)
            </p>
          </div>

          {/* Body Section */}
          <div className="p-4 sm:p-5 space-y-3.5 text-center">
            {/* User Identity Mini Banner */}
            <div className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/90 text-left">
              <div className="relative shrink-0">
                <img
                  src={
                    participant.avatarUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'
                  }
                  alt={participant.fullName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border-2 border-amber-300 shadow-xs"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white shadow-2xs">
                  ✓
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-black text-slate-900 truncate">
                  {participant.fullName}
                </h4>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="text-[11px] font-mono font-black text-[#006097] bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                    {participant.idCode}
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold truncate">
                    • {participant.region}
                  </span>
                </div>
              </div>

              {/* XP Pill */}
              <div className="shrink-0 text-right">
                <div className="flex items-center space-x-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
                  <Sparkles className="w-3 h-3 text-amber-500 fill-current" />
                  <span className="text-xs font-black text-amber-700">{participant.xp}</span>
                </div>
                <span className="text-[9px] text-slate-400 font-bold block mt-0.5">Points XP</span>
              </div>
            </div>

            {/* Personalized Branded QR Code */}
            <div className="relative flex justify-center py-1">
              <BrandedParticipantQRCode
                participant={participant}
                size={200}
                showScanBeam={true}
                showCenterAvatar={true}
              />
            </div>

            {/* Quick Helper Tools */}
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyCode}
                className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer border border-slate-200"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-black">Copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#006097]" />
                    <span>Copier ID</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsHighBrightness(!isHighBrightness)}
                className={`flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  isHighBrightness
                    ? 'bg-amber-100 text-amber-900 border-amber-300 font-black'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                <Sun className={`w-3.5 h-3.5 ${isHighBrightness ? 'text-amber-600 fill-current' : 'text-amber-500'}`} />
                <span>{isHighBrightness ? 'Lumière Max ON' : 'Plein Soleil'}</span>
              </motion.button>
            </div>

            {/* Dual Download Options: Full VIP Badge & Standalone QR */}
            <div className="space-y-2 pt-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadFullBadge}
                disabled={isDownloadingBadge}
                className="w-full bg-linear-to-r from-[#004e7c] via-[#006097] to-[#00875a] hover:opacity-95 text-white py-3 px-3 rounded-2xl text-xs font-black flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>
                  {isDownloadingBadge
                    ? 'Génération HD en cours...'
                    : 'Télécharger le Badge VIP Complet (HD)'}
                </span>
              </motion.button>

              <div className="grid grid-cols-2 gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadQRCodeOnly}
                  disabled={isDownloadingQR}
                  className="bg-sky-50 hover:bg-sky-100 text-[#006097] border border-sky-200 py-2 px-2.5 rounded-xl text-[11px] font-black flex items-center justify-center space-x-1 transition-all cursor-pointer disabled:opacity-60"
                >
                  <FileImage className="w-3.5 h-3.5" />
                  <span>{isDownloadingQR ? 'Création...' : 'QR Code Seul (HD)'}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleShare}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 py-2 px-2.5 rounded-xl text-[11px] font-black flex items-center justify-center space-x-1 transition-all cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Partager Pass</span>
                </motion.button>
              </div>
            </div>

            {downloadNotice && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 text-emerald-800 text-[11px] font-bold p-2.5 rounded-xl border border-emerald-200 flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{downloadNotice}</span>
              </motion.div>
            )}

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full bg-slate-900 hover:bg-black text-white font-extrabold py-2.5 rounded-2xl text-xs shadow-sm transition-colors cursor-pointer"
            >
              Fermer
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

