import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, CheckCircle2, ShieldCheck, Leaf, Share2 } from 'lucide-react';
import { ParticipantRecord } from '../offline/database';

interface MonBadgeViewProps {
  participant: ParticipantRecord;
}

export const MonBadgeView: React.FC<MonBadgeViewProps> = ({ participant }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (canvasRef.current) {
      const qrData = JSON.stringify({
        id: participant.id,
        code: participant.idCode,
        name: participant.fullName,
        region: participant.region,
      });

      QRCode.toCanvas(canvasRef.current, qrData, {
        width: 180,
        margin: 1,
        color: {
          dark: '#006097',
          light: '#ffffff',
        },
      });
    }
  }, [participant]);

  const handleDownloadBadge = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Badge_UNFPA_ODD_${participant.idCode}.png`;
    a.click();

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      <div className="text-center">
        <h1 className="text-2xl font-extrabold text-[#1b1b1b]">Mon Badge</h1>
        <p className="text-xs text-[#404851]">Badge Pass Officiel - SDG Trek UNFPA</p>
      </div>

      {/* Main Digital Pass Card Container with Dot Pattern Background */}
      <div className="bg-[#e6f3fa] bg-dot-pattern rounded-3xl p-6 relative border border-[#bfc7d2]/40 shadow-md">
        {/* White Inner Badge Frame matching Screenshot 2 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#e2e2e2] relative overflow-hidden">
          {/* Status Tag top right */}
          <div className="absolute top-0 right-0">
            <span className="bg-[#007abd] text-white text-[11px] font-bold px-3 py-1.5 rounded-bl-xl shadow-xs">
              Inscrit
            </span>
          </div>

          {/* Profile Avatar */}
          <div className="flex flex-col items-center text-center mt-2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop"
                alt={participant.fullName}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#006097] shadow-sm"
              />
              <div className="absolute bottom-0 right-0 bg-white p-1 rounded-full border border-[#006097] text-[#00875a]">
                <Leaf className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            <h2 className="text-xl font-extrabold text-[#1b1b1b] mt-3">
              {participant.fullName}
            </h2>
            <p className="text-xs font-mono font-semibold text-[#404851] mt-0.5 tracking-wider">
              ID: {participant.idCode}
            </p>
          </div>

          <hr className="my-4 border-[#e2e2e2]" />

          {/* QR Code Validation Section matching Screenshot 2 */}
          <div className="text-center space-y-3">
            <p className="text-[11px] font-bold text-[#404851] tracking-widest uppercase">
              SCANNEZ POUR VALIDER
            </p>

            <div className="bg-[#f3f3f3] p-4 rounded-xl inline-block border border-[#e2e2e2] shadow-inner">
              <canvas ref={canvasRef} className="mx-auto rounded-lg shadow-xs" />
              <p className="text-[9px] font-semibold text-[#707882] mt-2 uppercase tracking-wider">
                BADGE NUMÉRIQUE • OFFLINE APPROVED
              </p>
            </div>
          </div>
        </div>

        {/* Download / Export Action Button matching Screenshot 2 */}
        <div className="mt-6">
          <button
            onClick={handleDownloadBadge}
            className="w-full bg-[#007abd] hover:bg-[#006097] text-white font-extrabold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            <span>Exporter / Télécharger</span>
          </button>

          {downloadSuccess && (
            <p className="text-center text-xs font-semibold text-[#00875a] mt-2 flex items-center justify-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Badge téléchargé avec succès !</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
