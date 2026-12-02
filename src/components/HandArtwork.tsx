import { motion } from 'framer-motion';
import { assetUrl } from '../utils/assetUrl';

interface HandArtworkProps {
  /** Slightly intensifies copper highlight when central chip is active */
  chipActive?: boolean;
  /** True during the brief hand flick-lift animation when flipping open the chip */
  isFlipping?: boolean;
  skipIntro?: boolean;
}

/**
 * Positioned so the wrist anchors flush to the top-left poster corner while
 * the curled fingertips rest gracefully along the top edge of the central
 * microchip without obscuring the internal silicon die.
 */
export function HandArtwork({
  chipActive = false,
  isFlipping = false,
  skipIntro = false,
}: HandArtworkProps) {
  return (
    <motion.div
      initial={skipIntro ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: skipIntro ? 0.25 : 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute z-25 select-none"
      style={{
        left: '0%',
        top: '-15.5%',
        width: '68%',
        height: '66.6%',
        maskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 2.5%, black 8%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 2.5%, black 8%)',
      }}
      aria-hidden="true"
    >
      <motion.div
        animate={
          isFlipping
            ? {
                y: [0, -22, -6, 0],
                rotate: [0, -3.5, 0.8, 0],
                scale: [1, 1.03, 1],
              }
            : {
                y: [0, 2.5, 0],
                rotate: 0,
                scale: 1,
              }
        }
        transition={
          isFlipping
            ? {
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }
            : {
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        style={{ transformOrigin: '18% 18%' }}
        className="relative h-full w-full"
      >
        <img
          src={assetUrl('/assets/hand-risograph.png')}
          alt="Illustration of human hand holding central silicon microchip"
          className="h-full w-full object-contain object-left-top transition-[filter] duration-500"
          style={{
            filter: chipActive
              ? 'var(--palette-hand-filter) contrast(1.08) brightness(1.06) drop-shadow(0 16px 24px rgba(10, 8, 12, 0.62))'
              : 'var(--palette-hand-filter) contrast(1.05) brightness(0.98) drop-shadow(0 16px 22px rgba(10, 8, 12, 0.56))',
          }}
        />
        {/* Subtle warm contact bounce under the curled fingertips */}
        <div
          className="absolute transition-opacity duration-500"
          style={{
            left: '48%',
            top: '56%',
            width: '32%',
            height: '16%',
            background:
              'radial-gradient(ellipse at center, color-mix(in srgb, var(--palette-accent) 26%, transparent) 0%, transparent 70%)',
            opacity: chipActive || isFlipping ? 0.95 : 0.45,
          }}
        />
      </motion.div>
    </motion.div>
  );
}
