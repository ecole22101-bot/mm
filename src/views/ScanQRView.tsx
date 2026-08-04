import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { QrCode, Camera, CheckCircle2, Shield, Sparkles, AlertCircle, Video, VideoOff, Power, RefreshCw, Zap, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckpointRecord } from '../offline/database';
import { LaserScanner } from '../components/motion-ui/LaserScanner';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';

interface ScanQRViewProps {
  checkpoints: CheckpointRecord[];
  onValidateCheckpoint: (checkpointId: number) => Promise<{ success: boolean; xpEarned: number; checkpoint?: CheckpointRecord }>;
}

export const ScanQRView: React.FC<ScanQRViewProps> = ({
  checkpoints,
  onValidateCheckpoint,
}) => {
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [scanResult, setScanResult] = useState<{
    checkpoint?: CheckpointRecord;
    xpEarned: number;
    alreadyCompleted?: boolean;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Start real camera stream
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.warn("Camera access denied or unavailable:", err);
      setCameraError("Impossible d'accéder à la caméra. Vérifiez les autorisations ou utilisez la simulation de scan.");
      setIsCameraActive(false);
    }
  };

  // Stop / Disconnect camera stream
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleValidateById = async (id: number) => {
    setScanning(true);

    setTimeout(async () => {
      const result = await onValidateCheckpoint(id);
      setScanning(false);

      if (result.checkpoint) {
        setScanResult({
          checkpoint: result.checkpoint,
          xpEarned: result.xpEarned,
          alreadyCompleted: result.xpEarned === 0,
        });

        if (result.xpEarned > 0) {
          confetti({
            particleCount: 90,
            spread: 80,
            origin: { y: 0.6 },
          });
        }
      }
    }, 700);
  };

  const handleManualCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    
    // Parse checkpoint number from text like "checkpoint:3" or "3" or "ODD-3"
    const match = manualCode.match(/\d+/);
    const cpId = match ? parseInt(match[0], 10) : 1;
    handleValidateById(cpId);
    setManualCode('');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* View Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-1"
      >
        <h1 className="text-2xl font-black text-[#1b1b1b] flex items-center justify-center space-x-2">
          <QrCode className="w-6 h-6 text-[#006097]" />
          <span>Scanner QR Checkpoint</span>
        </h1>
        <p className="text-xs text-[#404851]">
          Scannez le panneau QR physique présent sur le parcours de la randonnée
        </p>
      </motion.div>

      {/* Camera / Viewfinder Box */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-[#1b1b1b] rounded-3xl p-5 text-white text-center relative overflow-hidden shadow-xl border border-[#404851]"
      >
        {/* Real Video Preview Stream */}
        <div className="w-full h-64 border-2 border-dashed border-[#ffba4b]/80 rounded-2xl mx-auto flex flex-col items-center justify-center relative bg-black/60 overflow-hidden">
          {isCameraActive ? (
            <video
              ref={videoRef}
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : null}

          {/* Laser Scanner animation effect */}
          <LaserScanner active={isCameraActive || scanning} color="rgba(255, 186, 75, 0.9)" />

          {/* Overlays */}
          {scanning ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative z-10 bg-black/80 p-4 rounded-2xl space-y-2 border border-[#ffba4b] backdrop-blur-xs shadow-2xl"
            >
              <QrCode className="w-12 h-12 text-[#ffba4b] animate-spin mx-auto" />
              <p className="text-xs font-black text-[#ffba4b]">Validation du Checkpoint en cours...</p>
            </motion.div>
          ) : !isCameraActive ? (
            <div className="relative z-10 p-4 space-y-3">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Camera className="w-12 h-12 text-gray-400 mx-auto" />
              </motion.div>
              <p className="text-xs text-gray-300 font-bold max-w-xs mx-auto">
                Appuyez sur "Ouvrir la Caméra Réelle" pour utiliser le scanner vidéo
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startCamera}
                className="bg-[#00875a] hover:bg-[#00704a] text-white text-xs font-black px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-1.5 mx-auto"
              >
                <Video className="w-4 h-4" />
                <span>Ouvrir la Caméra Réelle</span>
              </motion.button>
            </div>
          ) : null}

          {/* Target Box Markers */}
          <div className="absolute inset-8 pointer-events-none border-2 border-white/30 rounded-xl">
            <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-[#ffba4b]" />
            <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-[#ffba4b]" />
            <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-[#ffba4b]" />
            <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-[#ffba4b]" />
          </div>
        </div>

        {/* Camera Controls Bar */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1.5 text-gray-300 font-semibold">
            <span className={`w-2 h-2 rounded-full ${isCameraActive ? 'bg-[#00875a] animate-pulse' : 'bg-red-500'}`} />
            <span>{isCameraActive ? 'Caméra Active' : 'Caméra Inactive'}</span>
          </div>

          {isCameraActive ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={stopCamera}
              className="bg-red-600/90 hover:bg-red-700 text-white text-[11px] font-black px-3 py-1.5 rounded-xl flex items-center space-x-1 shadow-xs transition-all"
            >
              <VideoOff className="w-3.5 h-3.5" />
              <span>Désactiver Caméra</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startCamera}
              className="bg-[#006097] hover:bg-[#004e7c] text-white text-[11px] font-black px-3 py-1.5 rounded-xl flex items-center space-x-1 shadow-xs transition-all"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Activer Caméra</span>
            </motion.button>
          )}
        </div>

        {cameraError && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 p-2 bg-red-900/50 border border-red-500 text-red-200 text-[11px] rounded-xl font-semibold flex items-center space-x-1.5 text-left"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{cameraError}</span>
          </motion.div>
        )}
      </motion.div>

      {/* Simple Simulation Button & Direct Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl p-5 border border-[#e2e2e2] shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-[#1b1b1b] flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-[#ffba4b]" />
            <span>Simulateur de Scan Immédiat (Test Terrain)</span>
          </span>
          <span className="text-[10px] bg-[#e6f7f0] text-[#00875a] px-2.5 py-0.5 rounded-full font-extrabold uppercase">
            1-Clic
          </span>
        </div>

        <p className="text-[11px] text-[#404851]">
          Cliquez sur une borne pour simuler la détection du QR Code physiquement implanté sur le parcours :
        </p>

        {/* Quick Simulation Buttons Grid */}
        <StaggerContainer className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
          {checkpoints.map((cp) => (
            <StaggerItem
              key={cp.id}
              onClick={() => handleValidateById(cp.id)}
            >
              <div
                className={`p-3 rounded-2xl border text-left flex items-center space-x-2.5 transition-all text-xs font-black cursor-pointer h-full ${
                  cp.isCompleted
                    ? 'bg-[#e6f7f0] border-[#00875a] text-[#00875a]'
                    : 'bg-white border-[#e2e2e2] text-[#1b1b1b] hover:border-[#006097] hover:bg-[#f4f8fa]'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0 text-[#006097]" />
                <div className="truncate">
                  <span className="block truncate">Checkpoint #{cp.id}</span>
                  <span className="text-[10px] font-normal block text-[#404851] truncate">
                    ODD {cp.oddNumber} • {cp.isCompleted ? '✓ Validé' : '+50 XP'}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Manual Text Code Input */}
        <form onSubmit={handleManualCodeSubmit} className="pt-2 border-t border-[#f0f0f0] space-y-2">
          <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
            Ou saisissez le code QR manuellement :
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Ex: checkpoint:3 ou ODD-3"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              className="flex-1 px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="bg-[#006097] text-white text-xs font-black px-4 py-2 rounded-xl hover:bg-[#004e7c]"
            >
              Valider Code
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Scan Result Modal Popup */}
      <AnimatePresence>
        {scanResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-white rounded-3xl p-6 border-2 border-[#00875a] shadow-xl text-center space-y-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, delay: 0.1 }}
              className="w-14 h-14 rounded-full bg-[#e6f7f0] text-[#00875a] flex items-center justify-center mx-auto text-2xl"
            >
              <CheckCircle2 className="w-8 h-8" />
            </motion.div>

            <div>
              <h3 className="text-xl font-extrabold text-[#1b1b1b]">
                Checkpoint ODD {scanResult.checkpoint?.oddNumber} Validé !
              </h3>
              <p className="text-xs text-[#006097] font-bold mt-1">
                {scanResult.checkpoint?.title}
              </p>
            </div>

            {!scanResult.alreadyCompleted ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#fff8eb] p-3 rounded-xl border border-[#ffba4b]/40 text-[#7e5300] text-xs font-extrabold"
              >
                🎉 Bravo ! Vous avez gagné +<AnimatedCounter value={scanResult.xpEarned} /> XP
              </motion.div>
            ) : (
              <div className="bg-[#f3f3f3] p-2 rounded-xl text-xs text-[#404851] font-semibold">
                Vous aviez déjà validé ce checkpoint.
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setScanResult(null)}
              className="w-full bg-[#006097] text-white font-extrabold py-3 px-4 rounded-xl text-xs uppercase tracking-wider hover:bg-[#007abd]"
            >
              Fermer / Continuer
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
