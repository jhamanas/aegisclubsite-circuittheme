import { motion } from 'framer-motion';
import { CENTRAL_CHIP_BOUNDS } from '../data/circuitConfig';

interface CentralChipProps {
  isUnfurled: boolean;
  isFlipping?: boolean;
  isHovered: boolean;
  hasActivePanel: boolean;
  skipIntro?: boolean;
  onHoverChange: (hovered: boolean) => void;
  onClick: () => void;
}

// Internal radial PCB traces aligned to CENTRAL_CHIP_BOUNDS (340..665, 395..685)
const INTERNAL_TRACES = [
  'M 488 504 L 488 476 L 466 454 L 466 438',
  'M 498 504 L 498 466 L 486 454 L 486 432',
  'M 508 504 L 508 470 L 524 454 L 524 434',
  'M 520 504 L 520 482 L 546 456 L 546 440',
  'M 474 510 L 444 510 L 414 480 L 414 446',
  'M 474 522 L 434 522 L 408 496',
  'M 474 532 L 424 532 L 404 552 L 404 572',
  'M 474 542 L 446 542 L 424 564',
  'M 530 512 L 562 512 L 590 484 L 590 458',
  'M 530 524 L 578 524 L 604 498 L 618 498',
  'M 530 536 L 588 536 L 610 558 L 610 580',
  'M 530 548 L 562 548 L 592 578 L 592 600',
  'M 522 560 L 522 586 L 554 618 L 590 618',
  'M 510 560 L 510 596 L 538 624 L 538 652',
  'M 500 560 L 500 606 L 524 630 L 524 685',
  'M 488 560 L 488 610 L 510 632 L 510 685',
  'M 478 560 L 478 616 L 496 634 L 496 685',
  'M 474 552 L 456 570 L 456 618 L 482 644 L 482 685',
  'M 466 560 L 442 584 L 442 628 L 466 652 L 466 685',
  'M 456 594 L 414 594 L 386 622 L 340 622',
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
  isUnfurled,
  isFlipping = false,
  isHovered,
  hasActivePanel,
  skipIntro = false,
  onHoverChange,
  onClick,
}: CentralChipProps) {
  const { x, y, width, height } = CENTRAL_CHIP_BOUNDS;
  const illuminated = isHovered || hasActivePanel || isFlipping;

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
      aria-label={
        isUnfurled
          ? 'About AEGIS — Inspect Central Core'
          : 'Click chip to flip open and unfurl all AEGIS sections'
      }
      className="group absolute z-20 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-copper"
      style={{
        left: `${(x / 1000) * 100}%`,
        top: `${(y / 1360) * 100}%`,
        width: `${(width / 1000) * 100}%`,
        height: `${(height / 1360) * 100}%`,
        perspective: '1200px',
      }}
    >
      {/* Subtle copper ambient glow behind chip */}
      <motion.div
        animate={{
          opacity: illuminated ? 0.92 : isUnfurled ? [0.38, 0.58, 0.38] : [0.5, 0.82, 0.5],
          scale: isFlipping ? [1, 1.18, 1] : 1,
        }}
        transition={
          isFlipping
            ? { duration: 0.7 }
            : illuminated
              ? { duration: 0.25 }
              : { duration: isUnfurled ? 5.5 : 3.0, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute -inset-3 rounded-xl"
        style={{
          background:
            'radial-gradient(circle at 55% 65%, color-mix(in srgb, var(--palette-accent) 28%, transparent) 0%, color-mix(in srgb, var(--palette-muted) 12%, transparent) 45%, transparent 74%)',
        }}
      />

      {/* Radial shockwave pulse ring when flipping open */}
      {isFlipping && (
        <motion.div
          initial={{ opacity: 0.9, scale: 0.85 }}
          animate={{ opacity: 0, scale: 2.1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 rounded-[14px] border-2 border-copper"
        />
      )}

      {/* 3D Flippable Microchip Container */}
      <motion.div
        initial={false}
        animate={{
          rotateY: isUnfurled || isFlipping ? 180 : 0,
          scale: isFlipping ? [1, 1.05, 1] : 1,
        }}
        transition={{
          rotateY: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* FRONT FACE (0deg): Sealed Microchip Casing shown before first click */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[12px] transition-all duration-300"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background:
              'radial-gradient(circle at 60% 42%, color-mix(in srgb, var(--palette-muted) 22%, transparent) 0%, color-mix(in srgb, var(--palette-surface-alt) 95%, transparent) 42%, var(--palette-surface) 82%)',
            border: isHovered
              ? '1.5px solid color-mix(in srgb, var(--palette-accent) 85%, transparent)'
              : '1px solid color-mix(in srgb, var(--palette-accent) 45%, transparent)',
            boxShadow: isHovered
              ? '0 0 32px color-mix(in srgb, var(--palette-accent) 34%, transparent), inset 0 0 28px color-mix(in srgb, var(--palette-accent) 18%, transparent)'
              : '0 18px 44px rgba(10, 8, 12, 0.76), inset 0 0 20px color-mix(in srgb, var(--palette-accent) 8%, transparent)',
          }}
        >
          {/* Fine halftone dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(color-mix(in srgb, var(--palette-ink) 14%, transparent) 0.7px, transparent 0.7px)',
              backgroundSize: '4px 4px',
            }}
          />

          {/* Sealed Silicon Lid Engraving */}
          <svg
            viewBox="0 0 325 290"
            className="h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer PCB pin notches */}
            <g stroke="var(--palette-accent)" strokeWidth="1.2" opacity="0.55">
              {[75, 110, 145, 180, 215, 250].map((px) => (
                <g key={px}>
                  <line x1={px} y1={14} x2={px} y2={26} />
                  <line x1={px} y1={264} x2={px} y2={276} />
                </g>
              ))}
              {[65, 105, 145, 185, 225].map((py) => (
                <g key={py}>
                  <line x1={14} y1={py} x2={26} y2={py} />
                  <line x1={299} y1={py} x2={311} y2={py} />
                </g>
              ))}
            </g>

            {/* Chamfered copper corner brackets */}
            <path d="M 36 52 L 36 32 L 56 32" stroke="var(--palette-accent)" strokeWidth="1.8" />
            <path d="M 269 32 L 289 32 L 289 52" stroke="var(--palette-accent)" strokeWidth="1.8" />
            <path d="M 36 238 L 36 258 L 56 258" stroke="var(--palette-accent)" strokeWidth="1.8" />
            <path d="M 269 258 L 289 258 L 289 238" stroke="var(--palette-accent)" strokeWidth="1.8" />

            {/* Subtle etched shield seal in the center */}
            <motion.circle
              cx="162.5"
              cy="132"
              r="58"
              stroke="var(--palette-accent)"
              strokeWidth="1.1"
              strokeDasharray="6 4"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '162.5px 132px' }}
              opacity="0.55"
            />
            <circle
              cx="162.5"
              cy="132"
              r="44"
              fill="color-mix(in srgb, var(--palette-surface) 92%, transparent)"
              stroke="var(--palette-accent)"
              strokeWidth="1.6"
              opacity="0.88"
            />
            {/* Geometric A-Shield Seal */}
            <path
              d="M 162.5 99 L 186 154 L 173.5 154 L 168.5 142 L 156.5 142 L 151.5 154 L 139 154 Z M 162.5 117 L 159 131 L 166 131 Z"
              fill="var(--palette-ink)"
              opacity="0.92"
            />
            <path
              d="M 132 114 L 162.5 102 L 193 114 L 193 136 C 193 153 178 164 162.5 170 C 147 164 132 153 132 136 Z"
              stroke="var(--palette-accent)"
              strokeWidth="1.5"
              fill="none"
              opacity="0.72"
            />
          </svg>

          {/* Click Prompt Pill on Front Sealed Face */}
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2 rounded-[4px] border border-copper/65 bg-obsidian/92 px-2.5 py-1.5 text-[clamp(7.5px,0.75vw,9.5px)] tracking-[0.14em] text-ink uppercase shadow-[0_0_16px_color-mix(in_srgb,var(--palette-accent)_30%,transparent)]">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-copper shadow-[0_0_8px_var(--palette-accent)]" />
              <span className="font-medium">Click Chip to Unfurl</span>
            </span>
            <span className="shrink-0 whitespace-nowrap text-copper">Flip ›</span>
          </div>
        </div>

        {/* BACK FACE (180deg): Revealed Internal PCB Die & Traces */}
        <div
          className="relative h-full w-full overflow-hidden rounded-[12px] transition-all duration-300"
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background:
              'radial-gradient(circle at 74% 80%, color-mix(in srgb, var(--palette-muted) 24%, transparent) 0%, color-mix(in srgb, var(--palette-surface-alt) 94%, transparent) 36%, var(--palette-surface) 76%)',
            border: illuminated
              ? '1px solid color-mix(in srgb, var(--palette-accent) 65%, transparent)'
              : '1px solid color-mix(in srgb, var(--palette-accent) 26%, transparent)',
            boxShadow: illuminated
              ? '0 0 28px color-mix(in srgb, var(--palette-accent) 22%, transparent), inset 0 0 24px color-mix(in srgb, var(--palette-accent) 14%, transparent)'
              : '0 14px 36px rgba(10, 8, 12, 0.68), inset 0 0 18px color-mix(in srgb, var(--palette-accent) 6%, transparent)',
          }}
        >
          {/* Fine halftone surface texture on chip */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(color-mix(in srgb, var(--palette-ink) 12%, transparent) 0.6px, transparent 0.6px)',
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
              <stop offset="0%" stopColor="var(--palette-ink)" stopOpacity="0.95" />
              <stop offset="22%" stopColor="var(--palette-accent)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--palette-accent)" stopOpacity="0" />
            </radialGradient>
            <rect x={x} y={y} width={width} height={height} fill="url(#cornerFlare)" opacity={0.55} />

            {/* Internal processor copper lines */}
            <g
              filter={illuminated ? 'url(#chip-trace-glow)' : undefined}
              stroke={illuminated ? 'var(--palette-accent-bright)' : 'var(--palette-accent)'}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {INTERNAL_TRACES.map((d, idx) => (
                <motion.path
                  key={idx}
                  d={d}
                  strokeWidth={1.55}
                  initial={skipIntro ? false : { pathLength: 0, opacity: 0.35 }}
                  animate={
                    isUnfurled
                      ? { pathLength: 1, opacity: illuminated ? 1 : 0.88 }
                      : { pathLength: 0, opacity: 0.35 }
                  }
                  transition={{
                    pathLength: {
                      duration: skipIntro ? 0 : 0.9,
                      delay: skipIntro ? 0 : 0.25 + idx * 0.02,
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
                fill={illuminated ? 'var(--palette-ink)' : 'var(--palette-accent)'}
                initial={skipIntro ? false : { scale: 0, opacity: 0 }}
                animate={isUnfurled ? { scale: 1, opacity: 0.95 } : { scale: 0, opacity: 0 }}
                transition={{ delay: skipIntro ? 0 : 0.4 + idx * 0.025, duration: 0.3 }}
              />
            ))}

            {/* Central Silicon Die Square */}
            <motion.rect
              x={474}
              y={504}
              width={56}
              height={56}
              rx={2}
              fill="var(--palette-surface)"
              stroke={illuminated ? 'var(--palette-ink)' : 'var(--palette-accent)'}
              strokeWidth={1.9}
              initial={skipIntro ? false : { opacity: 0 }}
              animate={{ opacity: isUnfurled ? 1 : 0 }}
              transition={{ duration: 0.45, delay: skipIntro ? 0 : 0.25 }}
            />
            <rect
              x={484}
              y={514}
              width={36}
              height={36}
              stroke="var(--palette-muted)"
              strokeWidth={0.9}
              strokeDasharray="3 2"
              opacity={0.75}
            />
            <motion.circle
              cx={502}
              cy={532}
              r={4.2}
              fill="var(--palette-accent)"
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
                fill="var(--palette-ink)"
                animate={{
                  opacity: illuminated ? [0.8, 1, 0.8] : [0.55, 0.82, 0.55],
                  scale: illuminated ? 1.16 : 1,
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </g>
          </svg>

          {/* Persistent interactive label on revealed chip */}
          <div
            className={`pointer-events-none absolute right-2 bottom-2 left-2 flex items-center justify-between gap-1.5 rounded-[4px] border px-2 py-1 text-[clamp(7.5px,0.7vw,9px)] tracking-[0.12em] uppercase backdrop-blur-sm transition-all duration-300 ${
              isHovered
                ? 'border-copper bg-plum/95 text-ink shadow-[0_0_14px_color-mix(in_srgb,var(--palette-accent)_45%,transparent)]'
                : 'border-copper/45 bg-obsidian/88 text-ink/92'
            }`}
          >
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper shadow-[0_0_6px_var(--palette-accent)]" />
              <span className="font-medium">00 · ABOUT</span>
            </span>
            <span className="shrink-0 whitespace-nowrap text-copper">
              {isHovered ? 'ENTER →' : 'OPEN ›'}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
