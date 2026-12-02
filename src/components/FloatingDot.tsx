import { motion } from 'framer-motion';
import type { FloatingDotConfig } from '../data/circuitConfig';

interface FloatingDotProps {
  dot: FloatingDotConfig;
  index: number;
}

export function FloatingDot({ dot, index }: FloatingDotProps) {
  const fill = dot.color === 'orange' ? 'var(--palette-accent)' : 'var(--palette-ink)';

  return (
    <motion.circle
      cx={dot.x}
      cy={dot.y}
      r={dot.r}
      fill={fill}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={
        dot.pulse
          ? {
              opacity: [dot.opacity ?? 0.9, 0.45, dot.opacity ?? 0.9],
              scale: [1, 1.08, 1],
            }
          : {
              opacity: dot.opacity ?? 0.9,
              scale: 1,
            }
      }
      transition={
        dot.pulse
          ? {
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.02,
            }
          : {
              duration: 0.55,
              delay: 0.25 + (index % 12) * 0.04,
            }
      }
    />
  );
}
