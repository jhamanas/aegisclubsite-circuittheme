import { motion } from 'framer-motion';
import type { CircuitPathConfig } from '../data/circuitConfig';

interface CircuitPathProps {
  path: CircuitPathConfig;
  isHighlighted: boolean;
  isDimmed: boolean;
  isClickedFlash: boolean;
  skipIntro?: boolean;
}

export function CircuitPath({
  path,
  isHighlighted,
  isDimmed,
  isClickedFlash,
  skipIntro = false,
}: CircuitPathProps) {
  const baseColor =
    path.variant === 'white'
      ? 'var(--palette-ink)'
      : path.variant === 'muted'
        ? 'var(--palette-muted)'
        : 'var(--palette-accent)';

  const activeColor =
    path.variant === 'white' ? '#FFFFFF' : 'var(--palette-accent-bright)';

  const strokeWidth = path.strokeWidth ?? 1.5;

  return (
    <g className="pointer-events-none">
      {/* Subtle wide under-glow when highlighted or clicked */}
      {(isHighlighted || isClickedFlash) && (
        <motion.path
          d={path.d}
          fill="none"
          stroke={activeColor}
          strokeWidth={strokeWidth + 3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: isClickedFlash ? 0.55 : 0.28 }}
          exit={{ opacity: 0 }}
          style={{ filter: 'blur(2.5px)' }}
        />
      )}

      {/* Main animatable PCB trace */}
      <motion.path
        d={path.d}
        fill="none"
        stroke={isHighlighted || isClickedFlash ? activeColor : baseColor}
        strokeWidth={isHighlighted || isClickedFlash ? strokeWidth + 0.65 : strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={skipIntro ? false : { pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: 1,
          opacity: isClickedFlash
            ? 1
            : isHighlighted
              ? 1
              : isDimmed
                ? 0.26
                : path.variant === 'white'
                  ? 0.62
                  : 0.86,
        }}
        transition={{
          pathLength: {
            duration: skipIntro ? 0 : 1.45,
            delay: skipIntro ? 0 : (path.drawDelay ?? 0.4),
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: { duration: 0.25 },
        }}
      />

      {/* Small square PCB via / junction boxes along the trace */}
      {path.junctions?.map((pt, idx) => (
        <motion.g
          key={`${path.id}-j-${idx}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: isDimmed ? 0.35 : 0.95,
            scale: isHighlighted ? 1.18 : 1,
          }}
          transition={{
            opacity: { delay: (path.drawDelay ?? 0.4) + 0.7, duration: 0.35 },
            scale: { duration: 0.2 },
          }}
        >
          <rect
            x={pt.x - 3.5}
            y={pt.y - 3.5}
            width={7}
            height={7}
            fill="var(--palette-surface)"
            stroke={isHighlighted ? 'var(--palette-ink)' : baseColor}
            strokeWidth={1.1}
          />
          <circle
            cx={pt.x}
            cy={pt.y}
            r={1.3}
            fill={isHighlighted ? 'var(--palette-ink)' : baseColor}
          />
        </motion.g>
      ))}

      {/* Traveling luminous signal pulse along selected pathways */}
      {(path.hasPulse || isHighlighted || isClickedFlash) && (
        <circle
          r={isHighlighted || isClickedFlash ? 3.0 : 2.1}
          fill={isHighlighted || isClickedFlash ? 'var(--palette-ink)' : 'var(--palette-accent-bright)'}
          opacity={isDimmed ? 0.18 : isHighlighted || isClickedFlash ? 0.98 : 0.82}
        >
          <animateMotion
            dur={`${isHighlighted || isClickedFlash ? 1.8 : path.pulseDuration ?? 5.0}s`}
            begin={`${path.pulseDelay ?? 0}s`}
            repeatCount="indefinite"
            path={path.d}
          />
        </circle>
      )}
    </g>
  );
}
