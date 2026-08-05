import React, { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import { Sparkles, ShieldCheck, Maximize2, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { ParticipantRecord } from '../offline/database';

interface BrandedParticipantQRCodeProps {
  participant: ParticipantRecord;
  size?: number;
  showScanBeam?: boolean;
  showCenterAvatar?: boolean;
  onZoom?: () => void;
  className?: string;
  darkColor?: string;
  lightColor?: string;
}

export const BrandedParticipantQRCode: React.FC<BrandedParticipantQRCodeProps> = ({
  participant,
  size = 200,
  showScanBeam = true,
  showCenterAvatar = true,
  onZoom,
  className = '',
  darkColor = '#004e7c',
  lightColor = '#ffffff',
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    const generateQRCode = async () => {
      try {
        setIsGenerating(true);
        const qrPayload = JSON.stringify({
          id: participant.id,
          code: participant.idCode,
          name: participant.fullName,
          region: participant.region,
          type: 'UNFPA_PASSPORT_TOKEN',
          xp: participant.xp,
        });

        // Generate with High Error Correction 'H' (allows center avatar up to 30%)
        const dataUrl = await QRCode.toDataURL(qrPayload, {
          errorCorrectionLevel: 'H',
          width: size * 2, // 2x for Retina sharpness
          margin: 1.5,
          color: {
            dark: darkColor,
            light: lightColor,
          },
        });

        if (isMounted) {
          setQrDataUrl(dataUrl);
          setIsGenerating(false);
        }
      } catch (err) {
        console.error('Error generating QR code:', err);
        if (isMounted) setIsGenerating(false);
      }
    };

    generateQRCode();

    return () => {
      isMounted = false;
    };
  }, [participant, size, darkColor, lightColor]);

  const avatarSize = Math.max(34, Math.round(size * 0.23));

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white shadow-md border border-slate-200/90 select-none ${className}`}
      style={{ width: size + 28, minHeight: size + 28 }}
    >
      {/* Outer Stylized Corner Brackets */}
      <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#006097] rounded-tl-sm pointer-events-none" />
      <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#006097] rounded-tr-sm pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#00875a] rounded-bl-sm pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#00875a] rounded-br-sm pointer-events-none" />

      {/* QR Image Container */}
      <div
        className="relative flex items-center justify-center overflow-hidden rounded-xl bg-white"
        style={{ width: size, height: size }}
      >
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={`QR Code de ${participant.fullName}`}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-50 text-slate-400">
            <span className="text-xs font-semibold animate-pulse">Génération du Pass...</span>
          </div>
        )}

        {/* Dynamic Center Avatar / Emblem */}
        {showCenterAvatar && qrDataUrl && (
          <div
            className="absolute z-10 p-0.5 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.18)] border border-slate-200 flex items-center justify-center"
            style={{ width: avatarSize, height: avatarSize }}
          >
            <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 flex items-center justify-center">
              {participant.avatarUrl ? (
                <img
                  src={participant.avatarUrl}
                  alt={participant.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs font-black text-[#006097]">
                  {participant.fullName?.charAt(0) || 'U'}
                </span>
              )}
            </div>
            {/* Tiny verification dot */}
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-[7px] font-bold text-white shadow-2xs">
              ✓
            </div>
          </div>
        )}

        {/* Animated Laser Scanning Beam */}
        {showScanBeam && (
          <motion.div
            initial={{ top: '0%' }}
            animate={{ top: ['2%', '94%', '2%'] }}
            transition={{
              repeat: Infinity,
              duration: 2.8,
              ease: 'easeInOut',
            }}
            className="absolute left-1 right-1 h-0.5 bg-gradient-to-r from-transparent via-[#ba0030] to-transparent shadow-[0_0_8px_#ba0030] pointer-events-none opacity-85 z-20"
          >
            <div className="w-full h-3 -mt-1.5 bg-linear-to-b from-[#ba0030]/20 to-transparent pointer-events-none" />
          </motion.div>
        )}

        {/* Zoom trigger overlay button */}
        {onZoom && (
          <button
            onClick={onZoom}
            className="absolute inset-0 bg-slate-900/0 hover:bg-slate-900/30 transition-all flex items-center justify-center text-white opacity-0 hover:opacity-100 cursor-pointer rounded-xl group"
            title="Agrandir le QR Code"
          >
            <div className="bg-white/90 text-slate-800 px-2.5 py-1 rounded-full text-[10px] font-black shadow-md flex items-center space-x-1 backdrop-blur-xs">
              <Maximize2 className="w-3 h-3 text-[#006097]" />
              <span>Agrandir</span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};
