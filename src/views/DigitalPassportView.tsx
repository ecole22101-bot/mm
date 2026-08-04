import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Award, Download, Share2, CheckCircle2, ShieldCheck, QrCode, Sparkles,
  MapPin, Trophy, User, Calendar, FileText, Check, ExternalLink, RefreshCw, ZoomIn, Printer,
  Ticket, HeartPulse, Flag, Lock, Globe, Landmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParticipantRecord, CheckpointRecord } from '../offline/database';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';

interface DigitalPassportViewProps {
  participant: ParticipantRecord;
  checkpoints: CheckpointRecord[];
  onNavigateToScan?: () => void;
  onNavigateToQuiz?: () => void;
  onNavigateToMap?: () => void;
}

export const DigitalPassportView: React.FC<DigitalPassportViewProps> = ({
  participant,
  checkpoints,
  onNavigateToScan,
  onNavigateToQuiz,
  onNavigateToMap,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const certCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [downloadMsg, setDownloadMsg] = useState('');

  const completedCount = participant.completedCheckpoints?.length || 0;
  const totalCheckpoints = checkpoints.length || 17;
  const progressPercent = Math.round((completedCount / totalCheckpoints) * 100);
  const completedQuizCount = participant.completedQuizIds?.length || 6;
  const teamName = participant.teamName || 'Équipe Dakar Jeunes';
  const clubName = participant.clubName || 'Club ODD Sénégal';

  // Render main badge QR code
  useEffect(() => {
    if (canvasRef.current) {
      const qrData = JSON.stringify({
        id: participant.id,
        code: participant.idCode,
        name: participant.fullName,
        region: participant.region,
        type: 'UNFPA_PASSPORT_TOKEN',
      });

      QRCode.toCanvas(canvasRef.current, qrData, {
        width: 170,
        margin: 1,
        color: {
          dark: '#006097',
          light: '#ffffff',
        },
      });
    }
  }, [participant]);

  // Download Badge as PNG
  const handleDownloadBadge = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Passeport_UNFPA_${participant.idCode}.png`;
    a.click();
    setDownloadMsg('Passeport téléchargé avec succès !');
    setTimeout(() => setDownloadMsg(''), 3000);
  };

  // Share Badge
  const handleShareBadge = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Passeport Digital UNFPA - ${participant.fullName}`,
          text: `Je participe à la UNFPA Connected Walk avec l'ID ${participant.idCode}! J'ai accumulé ${participant.xp} XP!`,
          url: window.location.href,
        });
      } catch (e) {
        console.log('Share error', e);
      }
    } else {
      navigator.clipboard.writeText(`Badge UNFPA Code: ${participant.idCode} - ${participant.xp} XP`);
      setDownloadMsg('Code copié dans le presse-papier !');
      setTimeout(() => setDownloadMsg(''), 3000);
    }
  };

  // Print Official Certificate with iframe window fallback
  const handlePrintCertificate = () => {
    try {
      window.print();
    } catch (e) {
      console.warn('Direct print failed, opening print view:', e);
      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Certificat UNFPA Sénégal - ${participant.fullName}</title>
              <style>
                body { font-family: system-ui, sans-serif; padding: 40px; text-align: center; }
                .cert { border: 6px double #006097; padding: 30px; border-radius: 20px; max-width: 600px; margin: 0 auto; }
                h1 { color: #006097; font-size: 24px; margin-bottom: 5px; }
                h2 { font-size: 18px; letter-spacing: 2px; margin-top: 20px; }
                .name { font-size: 26px; font-weight: bold; color: #006097; border-bottom: 2px dashed #006097; display: inline-block; padding: 5px 30px; margin: 15px 0; }
                .footer { display: flex; justify-content: space-between; margin-top: 40px; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="cert">
                <div>🇺🇳 <strong>UNFPA SÉNÉGAL</strong> 🇸🇳</div>
                <h2>CERTIFICAT DE PARTICIPATION</h2>
                <p style="font-style: italic; font-size: 13px;">Marche Connectée Citoyenne pour les ODD, la Santé Reproductive & l'Égalité de Genre</p>
                <p style="margin-top: 20px;">Le FNUAP Sénégal et le Ministère de la Jeunesse décernent officiellement ce certificat à :</p>
                <div class="name">${participant.fullName}</div>
                <p style="font-size: 13px;">Pour sa participation active à la <strong>UNFPA Connected Walk 2026</strong> à Dakar (Place du Souvenir Africain) et l'accomplissement des parcours ODD.</p>
                <div style="margin-top: 20px; font-size: 13px;">
                  <span><strong>ID Code:</strong> ${participant.idCode}</span> | 
                  <span><strong>Score Total:</strong> ${participant.xp} XP</span> | 
                  <span><strong>Région:</strong> ${participant.region}</span>
                </div>
                <div class="footer">
                  <div>_______________________<br><strong>Représentant UNFPA</strong></div>
                  <div>🏆 <strong>Dakar, 2026</strong></div>
                  <div>_______________________<br><strong>Ministère de la Jeunesse</strong></div>
                </div>
              </div>
              <script>
                window.onload = function() { window.print(); }
              </script>
            </body>
          </html>
        `);
        printWin.document.close();
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Top Title Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#006097] p-5 rounded-3xl text-white shadow-md relative overflow-hidden border border-[#004e7c]"
      >
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="bg-white/15 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-white/20">
              Pass Officiel Citoyen
            </span>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Passeport Digital du Participant
            </h1>
            <p className="text-xs text-white/90">
              UNFPA Connected Walk • Événement National 2026
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-12 h-12 bg-white/15 backdrop-blur-md rounded-2xl flex items-center justify-center font-extrabold text-2xl shadow-inner border border-white/25"
          >
            <Award className="w-6 h-6 text-white" />
          </motion.div>
        </div>
      </motion.div>

      {/* Main Passport Identity & QR Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl border-2 border-[#006097]/20 shadow-md p-5 space-y-4 relative"
      >
        {/* Status Chip */}
        <div className="flex items-center justify-between">
          <span className="bg-[#e6f7f0] text-[#00875a] border border-[#00875a]/30 text-[10px] font-black px-3 py-1 rounded-full flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Badge Actif & Vérifié</span>
          </span>
          <span className="text-xs font-mono font-bold text-[#404851]">
            ID: <strong className="text-[#006097]">{participant.idCode}</strong>
          </span>
        </div>

        {/* Identity Row */}
        <div className="flex items-center space-x-4 pt-1">
          <div className="relative">
            <img
              src={participant.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'}
              alt={participant.fullName}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#006097] shadow-sm"
            />
            <div className="absolute -bottom-1 -right-1 bg-[#00875a] text-white p-1 rounded-full shadow-xs">
              <ShieldCheck className="w-3 h-3" />
            </div>
          </div>

          <div className="space-y-0.5 flex-1">
            <h2 className="text-lg font-black text-[#1b1b1b] leading-tight">
              {participant.fullName}
            </h2>
            <p className="text-xs text-[#404851] font-semibold">
              {teamName} • {participant.region}
            </p>
            <p className="text-[11px] text-[#707882]">
              Structure: <span className="font-bold text-[#1b1b1b]">{participant.youthStructure || clubName}</span>
            </p>
          </div>
        </div>

        <hr className="border-[#e2e2e2]" />

        {/* QR Code Section */}
        <div className="bg-[#f4f8fa] p-4 rounded-2xl border border-[#e2e2e2] text-center space-y-2">
          <p className="text-[10px] font-black text-[#006097] uppercase tracking-widest flex items-center justify-center space-x-1">
            <QrCode className="w-3 h-3" />
            <span>QR CODE D'ÉMARGEMENT & ACCÈS</span>
          </p>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-block bg-white p-3 rounded-xl border border-[#e2e2e2] shadow-xs relative group cursor-pointer"
            onClick={() => setShowQrModal(true)}
          >
            <canvas ref={canvasRef} className="mx-auto rounded-lg" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center text-white text-xs font-bold space-x-1 backdrop-blur-[1px]">
              <ZoomIn className="w-4 h-4" />
              <span>Agrandir</span>
            </div>
          </motion.div>

          <p className="text-[10px] font-semibold text-[#707882]">
            Présentez ce QR Code aux organisateurs pour valider votre présence.
          </p>

          <div className="flex items-center justify-center gap-2 pt-1">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDownloadBadge}
              className="bg-[#006097] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl hover:bg-[#007abd] transition-all flex items-center space-x-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleShareBadge}
              className="bg-white border border-[#006097] text-[#006097] text-xs font-extrabold px-3 py-1.5 rounded-xl hover:bg-[#e6f3fa] transition-all flex items-center space-x-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Partager</span>
            </motion.button>
          </div>

          {downloadMsg && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] font-bold text-[#00875a] flex items-center justify-center space-x-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{downloadMsg}</span>
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Progress & Summary Meter Grid */}
      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
          <span className="text-xl font-black text-[#006097] block">
            <AnimatedCounter value={participant.xp} />
          </span>
          <span className="text-[10px] font-extrabold text-[#707882] uppercase">Points XP</span>
        </StaggerItem>
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
          <span className="text-xl font-black text-[#00875a] block">8e</span>
          <span className="text-[10px] font-extrabold text-[#707882] uppercase">Rang National</span>
        </StaggerItem>
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
          <span className="text-xl font-black text-[#ba0030] block">
            <AnimatedCounter value={completedCount} /> / {totalCheckpoints}
          </span>
          <span className="text-[10px] font-extrabold text-[#707882] uppercase">Checkpoints</span>
        </StaggerItem>
        <StaggerItem className="bg-white p-3.5 rounded-2xl border border-[#e2e2e2] text-center shadow-xs">
          <span className="text-xl font-black text-[#ffba4b] block">
            <AnimatedCounter value={completedQuizCount} />
          </span>
          <span className="text-[10px] font-extrabold text-[#707882] uppercase">Quiz Validés</span>
        </StaggerItem>
      </StaggerContainer>

      {/* Trek Progress Detail Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-[#1b1b1b]">Progression de la Randonnée</h3>
          <span className="text-xs font-extrabold text-[#006097] bg-[#e6f3fa] px-2.5 py-0.5 rounded-full">
            {progressPercent}% Accompli
          </span>
        </div>

        {/* Animated Bar */}
        <div className="w-full bg-[#e2e2e2] h-3.5 rounded-full overflow-hidden p-0.5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-gradient-to-r from-[#006097] to-[#00875a] h-full rounded-full"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold text-[#404851] pt-1">
          <span>{completedCount} checkpoints validés</span>
          <span>{totalCheckpoints - completedCount} restants</span>
        </div>
      </motion.div>

      {/* Badges Collection Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-3"
      >
        <h3 className="text-sm font-black text-[#1b1b1b] flex items-center space-x-1.5">
          <Award className="w-4 h-4 text-[#ffba4b]" />
          <span>Badges & Récompenses Débloqués</span>
        </h3>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { name: 'Inscrit ODD Trek', icon: Ticket, unlocked: true, color: 'bg-blue-50 text-blue-700 border-blue-200' },
            { name: 'Premier Checkpoint', icon: MapPin, unlocked: completedCount >= 1, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            { name: 'Expert SR & VBG', icon: HeartPulse, unlocked: completedQuizCount >= 3, color: 'bg-purple-50 text-purple-700 border-purple-200' },
            { name: 'Champion Finisher', icon: Flag, unlocked: completedCount >= totalCheckpoints, color: 'bg-amber-50 text-amber-800 border-amber-300' },
          ].map((b, i) => {
            const BadgeIcon = b.icon;
            return (
              <StaggerItem
                key={i}
                className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
                  b.unlocked ? b.color : 'bg-gray-50 text-gray-400 border-gray-200 opacity-60'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/80 shadow-2xs mx-auto flex items-center justify-center">
                  <BadgeIcon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black block leading-tight">{b.name}</span>
                <span className="text-[9px] font-bold flex items-center justify-center space-x-1">
                  {b.unlocked ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-[#00875a]" />
                      <span>Débloqué</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3 h-3 text-gray-400" />
                      <span>Verrouillé</span>
                    </>
                  )}
                </span>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </motion.div>

      {/* Official Certificate Banner */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-gradient-to-r from-[#1b1b1b] to-[#404851] text-white rounded-3xl p-5 shadow-md flex items-center justify-between"
      >
        <div className="space-y-1">
          <span className="bg-[#ffba4b] text-[#1b1b1b] text-[9px] font-black px-2 py-0.5 rounded-md uppercase">
            Document Officiel
          </span>
          <h3 className="text-sm font-black">Certificat de Participation UNFPA</h3>
          <p className="text-[11px] text-gray-300">
            Attestation officielle signée par le FNUAP Sénégal.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCertificate(true)}
          className="bg-white text-[#1b1b1b] hover:bg-[#e6f3fa] text-xs font-black px-3.5 py-2 rounded-xl shadow-sm transition-all whitespace-nowrap"
        >
          Voir Certificat
        </motion.button>
      </motion.div>

      {/* QR Code Zoom Modal */}
      <AnimatePresence>
        {showQrModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl"
            >
              <h3 className="text-base font-black text-[#1b1b1b]">Badge QR Code Grand Format</h3>
              <p className="text-xs text-[#404851]">{participant.fullName} • {participant.idCode}</p>

              <div className="bg-white p-4 rounded-2xl border-2 border-[#006097] inline-block shadow-md">
                <canvas ref={canvasRef} className="mx-auto" />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowQrModal(false)}
                className="w-full bg-[#006097] text-white font-extrabold py-2.5 rounded-2xl text-xs"
              >
                Fermer
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Printable Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="printable-certificate bg-white rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border-4 border-[#006097]"
            >
              {/* Certificate Header */}
              <div className="text-center space-y-2 border-b-2 border-[#006097] pb-4">
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#006097]/10 flex items-center justify-center text-[#006097]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-[#006097] tracking-wider">UNFPA SÉNÉGAL</span>
                  <div className="w-8 h-8 rounded-full bg-[#00875a]/10 flex items-center justify-center text-[#00875a]">
                    <Landmark className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-xl font-extrabold uppercase text-[#1b1b1b] tracking-widest pt-2">
                  CERTIFICAT DE PARTICIPATION
                </h2>
                <p className="text-xs font-serif italic text-[#404851]">
                  Marche Connectée Citoyenne pour les ODD, la Santé Reproductive & l'Égalité de Genre
                </p>
              </div>

              {/* Body */}
              <div className="text-center space-y-4 py-4 px-2">
                <p className="text-xs font-medium text-[#404851]">
                  Le FNUAP Sénégal et le Ministère de la Jeunesse décernent officiellement ce présent certificat à :
                </p>

                <div className="text-2xl font-black text-[#006097] border-b-2 border-dashed border-[#006097] inline-block px-8 py-1">
                  {participant.fullName}
                </div>

                <p className="text-xs text-[#1b1b1b] max-w-lg mx-auto leading-relaxed">
                  Pour sa participation active à la <strong>UNFPA Connected Walk 2026</strong> à la Place du Souvenir Africain de Dakar, le franchissement des checkpoints des 17 ODD et son engagement citoyen.
                </p>

                <div className="flex justify-around pt-4 text-xs font-semibold text-[#404851]">
                  <div>
                    <p className="font-bold text-[#1b1b1b]">Identifiant Code</p>
                    <p className="font-mono text-[#006097]">{participant.idCode}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1b1b1b]">Score Total</p>
                    <p className="text-[#00875a] font-black">{participant.xp} XP</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1b1b1b]">Région</p>
                    <p>{participant.region}</p>
                  </div>
                </div>
              </div>

              {/* Signatures & Footer */}
              <div className="flex items-end justify-between border-t border-[#e2e2e2] pt-4 text-[10px] text-[#707882]">
                <div className="text-center space-y-1">
                  <div className="w-24 border-b border-[#1b1b1b] mx-auto" />
                  <p className="font-bold text-[#1b1b1b]">Représentant UNFPA</p>
                </div>

                <div className="text-center">
                  <Trophy className="w-6 h-6 text-[#ffba4b] mx-auto" />
                  <p className="font-black text-[#006097]">Dakar, 2026</p>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-24 border-b border-[#1b1b1b] mx-auto" />
                  <p className="font-bold text-[#1b1b1b]">Ministère de la Jeunesse</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#e2e2e2] print:hidden">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handlePrintCertificate}
                  className="bg-[#00875a] hover:bg-[#00704a] text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center space-x-1 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setShowCertificate(false)}
                  className="bg-[#f3f3f3] hover:bg-gray-200 text-[#1b1b1b] font-extrabold px-4 py-2 rounded-xl text-xs transition-all"
                >
                  Fermer
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
