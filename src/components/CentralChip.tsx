import { motion } from 'framer-motion';
import { CENTRAL_CHIP_BOUNDS } from '../data/circuitConfig';

interface CentralChipProps {
  isHovered: boolean;
  hasActivePanel: boolean;
  skipIntro?: boolean;
  onHoverChange: (hovered: boolean) => void;
  onClick: () => void;
}

// Internal radial PCB traces aligned to CENTRAL_CHIP_BOUNDS (340..665, 395..685)
const INTERNAL_TRACES = [
  // Top quadrant traces ending in circular pads
  'M 488 504 L 488 476 L 466 454 L 466 438',
  'M 498 504 L 498 466 L 486 454 L 486 432',
  'M 508 504 L 508 470 L 524 454 L 524 434',
  'M 520 504 L 520 482 L 546 456 L 546 440',
  // Upper-left radial traces
  'M 474 510 L 444 510 L 414 480 L 414 446',
  'M 474 522 L 434 522 L 408 496',
  'M 474 532 L 424 532 L 404 552 L 404 572',
  'M 474 542 L 446 542 L 424 564',
  // Right quadrant radial traces
  'M 530 512 L 562 512 L 590 484 L 590 458',
  'M 530 524 L 578 524 L 604 498 L 618 498',
  'M 530 536 L 588 536 L 610 558 L 610 580',
  'M 530 548 L 562 548 L 592 578 L 592 600',
  // Bottom-right internal traces
  'M 522 560 L 522 586 L 554 618 L 590 618',
  'M 510 560 L 510 596 L 538 624 L 538 652',
  'M 500 560 L 500 606 L 524 630 L 524 685',
  // Lower-left & southern exit traces
  'M 488 560 L 488 610 L 510 632 L 510 685',
  'M 478 560 L 478 616 L 496 634 L 496 685',
  'M 474 552 L 456 570 L 456 618 L 482 644 L 482 685',
  'M 466 560 L 442 584 L 442 628 L 466 652 L 466 685',
  // West edge branch to fingerprint node
  'M 456 594 L 414 594 L 386 622 L 340 622',
  // South-east branch to portrait & topographic buses
  'M 522 578 L 538 594 L 538 685',
  'M 530 560 L 560 590 L 560 685',
];

const TERMINAL_PADS = [
  { x: 466, y: 438, r: 3.5 },
  { x: 486, y: 432, r: 3.5 },
  { x: 524, y: 434, r: 3.5 },
  { x: 546, y: 440, r: 3.5 },
  { x: 414, y: 446, r: 4.0 },
  { x: 408, y: 496, r: 3.3 },
  { x: 404, y: 572, r: 3.6 },
  { x: 424, y: 564, r: 3.1 },
  { x: 590, y: 458, r: 3.6 },
  { x: 618, y: 498, r: 3.8 },
  { x: 610, y: 580, r: 3.5 },
  { x: 592, y: 600, r: 3.5 },
  { x: 590, y: 618, r: 3.6 },
  { x: 538, y: 652, r: 3.5 },
];

export function CentralChip({
  isHovered,
  hasActivePanel,
  skipIntro = false,
  onHoverChange,
  onClick,
}: CentralChipProps) {
  const { x, y, width, height } = CENTRAL_CHIP_BOUNDS;
  const illuminated = isHovered || hasActivePanel;

  return (
    <motion.div
      initial={skipIntro ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: skipIntro ? 0.2 : 0.85, delay: skipIntro ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label="About the Club — Inspect Central Club Core"
      className="group absolute z-20 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#D97850]"
      style={{
        left: `${(x / 1000) * 100}%`,
        top: `${(y / 1360) * 100}%`,
        width: `${(width / 1000) * 100}%`,
        height: `${(height / 1360) * 100}%`,
      }}
    >
      {/* Subtle copper-burgundy ambient glow behind chip */}
      <motion.div
        animate={{
          opacity: illuminated ? 0.88 : [0.38, 0.58, 0.38],
        }}
        transition={
          illuminated
            ? { duration: 0.25 }
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -inset-3 rounded-xl"
        style={{
          background:
            'radial-gradient(circle at 55% 65%, rgba(217, 120, 80, 0.24) 0%, rgba(168, 91, 67, 0.1) 45%, transparent 74%)',
        }}
      />

      {/* Microchip substrate body */}
      <div
        className="relative h-full w-full overflow-hidden rounded-[12px] transition-all duration-300"
        style={{
          background:
            'radial-gradient(circle at 74% 80%, rgba(168, 91, 67, 0.24) 0%, rgba(38, 21, 29, 0.94) 36%, #171218 76%)',
          border: illuminated
            ? '1px solid rgba(217, 120, 80, 0.65)'
            : '1px solid rgba(217, 120, 80, 0.26)',
          boxShadow: illuminated
            ? '0 0 28px rgba(217, 120, 80, 0.22), inset 0 0 24px rgba(217, 120, 80, 0.14)'
            : '0 14px 36px rgba(10, 8, 12, 0.68), inset 0 0 18px rgba(217, 120, 80, 0.06)',
        }}
      >
        {/* Fine halftone surface texture on chip */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(rgba(231, 227, 216, 0.12) 0.6px, transparent 0.6px)',
            backgroundSize: '4px 4px',
          }}
        />

        {/* Internal SVG processor die + copper traces aligned to exact canvas coords */}
        <svg
          viewBox={`${x} ${y} ${width} ${height}`}
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="chip-trace-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <radialGradient id="cornerFlare" cx="94%" cy="90%" r="36%">
            <stop offset="0%" stopColor="#E7E3D8" stopOpacity="0.95" />
            <stop offset="22%" stopColor="#D97850" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#D97850" stopOpacity="0" />
          </radialGradient>
          <rect x={x} y={y} width={width} height={height} fill="url(#cornerFlare)" opacity={0.55} />

          {/* Internal processor copper lines */}
          <g
            filter={illuminated ? 'url(#chip-trace-glow)' : undefined}
            stroke={illuminated ? '#E8926D' : '#D97850'}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {INTERNAL_TRACES.map((d, idx) => (
              <motion.path
                key={idx}
                d={d}
                strokeWidth={1.55}
                initial={skipIntro ? false : { pathLength: 0, opacity: 0.35 }}
                animate={{ pathLength: 1, opacity: illuminated ? 1 : 0.88 }}
                transition={{
                  pathLength: {
                    duration: skipIntro ? 0 : 1.1,
                    delay: skipIntro ? 0 : 0.25 + idx * 0.025,
                    ease: 'easeOut',
                  },
                  opacity: { duration: 0.3 },
                }}
              />
            ))}
          </g>

          {/* Terminal copper circular pads */}
          {TERMINAL_PADS.map((pad, idx) => (
            <motion.circle
              key={idx}
              cx={pad.x}
              cy={pad.y}
              r={pad.r}
              fill={illuminated ? '#E7E3D8' : '#D97850'}
              initial={skipIntro ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.95 }}
              transition={{ delay: skipIntro ? 0 : 0.5 + idx * 0.03, duration: 0.3 }}
            />
          ))}

          {/* Central Silicon Die Square */}
          <motion.rect
            x={474}
            y={504}
            width={56}
            height={56}
            rx={2}
            fill="#1A1318"
            stroke={illuminated ? '#E7E3D8' : '#D97850'}
            strokeWidth={1.9}
            initial={skipIntro ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: skipIntro ? 0 : 0.2 }}
          />
          <rect
            x={484}
            y={514}
            width={36}
            height={36}
            stroke="#A85B43"
            strokeWidth={0.9}
            strokeDasharray="3 2"
            opacity={0.75}
          />
          <motion.circle
            cx={502}
            cy={532}
            r={4.2}
            fill="#D97850"
            animate={{
              opacity: [0.45, 1, 0.45],
              scale: [0.9, 1.18, 0.9],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Specular four-point star flare near bottom-right corner */}
          <g transform="translate(648, 662)">
            <motion.path
              d="M 0 -17 L 2.2 -2.2 L 17 0 L 2.2 2.2 L 0 17 L -2.2 2.2 L -17 0 L -2.2 -2.2 Z"
              fill="#E7E3D8"
              animate={{
                opacity: illuminated ? [0.8, 1, 0.8] : [0.55, 0.82, 0.55],
                scale: illuminated ? 1.16 : 1,
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>
        </svg>

        {/* Persistent interactive label on chip so new visitors know it is clickable */}
        <div
          className={`pointer-events-none absolute right-2 bottom-2 left-2 flex items-center justify-between gap-1.5 rounded-[4px] border px-2 py-1 text-[clamp(7.5px,0.7vw,9px)] tracking-[0.12em] uppercase backdrop-blur-sm transition-all duration-300 ${
            isHovered
              ? 'border-[#D97850] bg-[#26151D]/95 text-[#E7E3D8] shadow-[0_0_14px_rgba(217,120,80,0.45)]'
              : 'border-[#D97850]/45 bg-[#171218]/88 text-[#E7E3D8]/92'
          }`}
        >
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97850] shadow-[0_0_6px_#D97850]" />
            <span className="font-medium">00 · ABOUT</span>
          </span>
          <span className="shrink-0 whitespace-nowrap text-[#D97850]">
            {isHovered ? 'ENTER →' : 'OPEN ›'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
