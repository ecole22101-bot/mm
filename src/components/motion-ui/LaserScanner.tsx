import React from 'react';
import { motion } from 'motion/react';

interface LaserScannerProps {
  isScanning: boolean;
}

export const LaserScanner: React.FC<LaserScannerProps> = ({ isScanning }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      {/* 4 Neon corner brackets */}
      <div className="absolute top-2 left-2 w-6 h-6 border-t-3 border-l-3 border-[#006097] rounded-tl-lg" />
      <div className="absolute top-2 right-2 w-6 h-6 border-t-3 border-r-3 border-[#006097] rounded-tr-lg" />
      <div className="absolute bottom-2 left-2 w-6 h-6 border-b-3 border-l-3 border-[#006097] rounded-bl-lg" />
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-3 border-r-3 border-[#006097] rounded-br-lg" />

      {/* Moving Laser Beam */}
      <motion.div
        animate={{
          y: ['0%', '100%', '0%'],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-full h-1 bg-gradient-to-r from-transparent via-[#007abd] to-transparent shadow-[0_0_12px_#007abd]"
      />

      {/* Subtle glowing center grid target */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="w-16 h-16 border border-dashed border-[#006097] rounded-xl" />
      </div>
    </div>
  );
};
