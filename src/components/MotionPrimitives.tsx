import { type ReactNode, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltShowcaseCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'blue' | 'gold';
}

export function TiltShowcaseCard({
  children,
  className = '',
  accent = 'blue',
}: TiltShowcaseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 4.5;
    const rotateX = (0.5 - y) * 4.5;
    setTilt({
      rotateX,
      rotateY,
      glowX: Math.round(x * 100),
      glowY: Math.round(y * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  const glowColor =
    accent === 'gold' ? 'rgba(245, 196, 81, 0.14)' : 'rgba(0, 168, 255, 0.14)';

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{
        rotateX: prefersReducedMotion ? 0 : tilt.rotateX,
        rotateY: prefersReducedMotion ? 0 : tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={{ transformPerspective: 1100 }}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11131D]/85 backdrop-blur-md transition-colors duration-200 hover:border-white/[0.16] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${tilt.glowX}% ${tilt.glowY}%, ${glowColor}, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
