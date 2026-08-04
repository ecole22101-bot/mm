import React from 'react';
import { motion } from 'motion/react';

interface FloatingElementProps {
  children: React.ReactNode;
  duration?: number;
  distance?: number;
  className?: string;
}

export const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  duration = 3,
  distance = 6,
  className = '',
}) => {
  return (
    <motion.div
      animate={{
        y: [-distance / 2, distance / 2, -distance / 2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const PulseBeacon: React.FC<{
  color?: string;
  size?: string;
  className?: string;
}> = ({ color = 'bg-[#00875a]', size = 'w-3 h-3', className = '' }) => {
  return (
    <span className={`relative flex items-center justify-center ${size} ${className}`}>
      <motion.span
        animate={{
          scale: [1, 2.2, 1],
          opacity: [0.8, 0, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute inline-flex h-full w-full rounded-full ${color} opacity-75`}
      />
      <span className={`relative inline-flex rounded-full ${size} ${color}`} />
    </span>
  );
};
