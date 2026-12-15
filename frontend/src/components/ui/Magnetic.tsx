'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
  disabled?: boolean;
}

/**
 * Reusable cursor-following wrapper powered by MotionValues + Springs.
 * Automatically disables on touch/coarse-pointer devices or when reduced motion is preferred.
 */
export function Magnetic({
  children,
  className,
  strength = 0.28,
  radius = 80,
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const hasTouch = 'ontouchstart' in window && coarse;
    setIsTouchDevice(coarse || hasTouch);
  }, []);

  const isDisabled = disabled || Boolean(prefersReducedMotion) || isTouchDevice;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isDisabled || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance <= radius + Math.max(rect.width, rect.height) / 2) {
      rawX.set(deltaX * strength);
      rawY.set(deltaY * strength);
    }
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (isDisabled) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}
