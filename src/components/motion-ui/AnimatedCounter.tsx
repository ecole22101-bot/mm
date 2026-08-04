import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 1,
  className = '',
}) => {
  const spring = useSpring(0, {
    stiffness: 80,
    damping: 18,
    mass: 0.8,
  });

  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString('fr-FR')
  );

  const [currentVal, setCurrentVal] = useState<string>(
    value.toLocaleString('fr-FR')
  );

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const unsubscribe = display.on('change', (latest) => {
      setCurrentVal(latest);
    });
    return () => unsubscribe();
  }, [display]);

  return (
    <span className={className}>
      {prefix}
      {currentVal}
      {suffix}
    </span>
  );
};
