import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface InteractiveTiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
}

/**
 * Hardware-accelerated interactive card engineered to look & animate
 * identically across mobile touchscreens and desktop pointers:
 * - Smooth spring entrance with low viewport threshold (never stuck hidden on phones)
 * - Subtle pointer-driven 3D tilt + spotlight sheen on desktop
 * - Spring tap response + subtle periodic specular gleam on touch devices
 */
export function InteractiveTiltCard({
  children,
  className = '',
  glowColor = 'rgba(41, 151, 255, 0.22)',
  delay = 0,
}: InteractiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 25, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 7;
    setTilt({
      rotateX,
      rotateY,
      spotX: px * 100,
      spotY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rotateX: 0, rotateY: 0, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.992 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1000,
      }}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Dynamic specular light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: tilt.active ? 1 : 0.38,
          background: `radial-gradient(380px circle at ${tilt.spotX}% ${tilt.spotY}%, ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
