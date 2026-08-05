import React, { useState } from 'react';
import { Download, CheckCircle2, ShieldCheck, Leaf, Share2, Sparkles, ZoomIn, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { ParticipantRecord } from '../offline/database';
import { BrandedParticipantQRCode } from '../components/BrandedParticipantQRCode';
import { BadgeQRModal } from '../components/BadgeQRModal';

interface MonBadgeViewProps {
  participant: ParticipantRecord;
}

export const MonBadgeView: React.FC<MonBadgeViewProps> = ({ participant }) => {
  const [showModal, setShowModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  return (
    <div className="max-w-md mx-auto px-3.5 sm:px-4 py-4 space-y-4">
      <div className="text-center">
        <h1 className="text-2xl font-black text-[#1b1b1b]">Mon Badge Officiel</h1>
        <p className="text-xs text-[#404851]">Pass Numérique Citoyen • Événement UNFPA 2026</p>
      </div>

      {/* Main Digital Pass Card Container with Dot Pattern Background */}
      <div className="bg-linear-to-b from-[#e6f3fa] to-[#d8edf8] rounded-3xl p-5 sm:p-6 relative border border-sky-200/80 shadow-lg">
        {/* White Inner Badge Frame */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-slate-200 relative overflow-hidden space-y-4">
          {/* Status Tag top right */}
          <div className="absolute top-0 right-0">
            <span className="bg-[#007abd] text-white text-[11px] font-black px-3.5 py-1.5 rounded-bl-2xl shadow-xs uppercase tracking-wider flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Inscrit Vérifié</span>
            </span>
          </div>

          {/* Profile Avatar */}
          <div className="flex flex-col items-center text-center mt-2">
            <div className="relative">
              <img
                src={
                  participant.avatarUrl ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'
                }
                alt={participant.fullName}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover border-4 border-[#006097] shadow-sm"
              />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white shadow-xs">
                <Leaf className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            <h2 className="text-xl font-black text-slate-900 mt-3">
              {participant.fullName}
            </h2>
            <p className="text-xs font-mono font-bold text-[#006097] mt-0.5 tracking-wider bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
              ID: {participant.idCode}
            </p>
            <p className="text-[11px] text-slate-500 font-semibold mt-1">
              {participant.teamName || 'Équipe Dakar'} • {participant.region || 'Dakar'}
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* QR Code Validation Section with Branded Component */}
          <div className="text-center space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-black text-[#006097] tracking-widest uppercase">
                SCANNEZ POUR VALIDER
              </span>
              <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                ⭐ {participant.xp} XP
              </span>
            </div>

            <div className="flex justify-center py-1">
              <BrandedParticipantQRCode
                participant={participant}
                size={190}
                showScanBeam={true}
                showCenterAvatar={true}
                onZoom={() => setShowModal(true)}
              />
            </div>

            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              BADGE NUMÉRIQUE CITOYEN • OFFLINE APPROVED
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowModal(true)}
            className="flex-1 bg-[#007abd] hover:bg-[#006097] text-white font-black py-3 px-4 rounded-2xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer text-xs"
          >
            <ZoomIn className="w-4 h-4 text-amber-300" />
            <span>Plein Écran & Téléchargement</span>
          </motion.button>
        </div>
      </div>

      {/* High-Definition QR Code Modal */}
      <BadgeQRModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        participant={participant}
      />
    </div>
  );
};
