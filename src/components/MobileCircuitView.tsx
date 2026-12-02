import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CENTRAL_CHIP_BOUNDS, VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';
import { assetUrl } from '../utils/assetUrl';
import { MobileRowDecoration } from './MobileDecorations';
import { PanelArtwork } from './PanelArtwork';

interface MobileCircuitViewProps {
  isUnfurled: boolean;
  isFlipping?: boolean;
  selectedPanelId: string | null;
  skipIntro?: boolean;
  onSelectPanel: (panel: VisualPanelConfig) => void;
  onSelectChip: () => void;
}

const MOBILE_CHIP_TRACES = [
  'M 488 504 L 488 476 L 466 454 L 466 438',
  'M 498 504 L 498 466 L 486 454 L 486 432',
  'M 508 504 L 508 470 L 524 454 L 524 434',
  'M 520 504 L 520 482 L 546 456 L 546 440',
  'M 474 510 L 444 510 L 414 480 L 414 446',
  'M 474 522 L 434 522 L 408 496',
  'M 474 532 L 424 532 L 404 552 L 404 572',
  'M 530 512 L 562 512 L 590 484 L 590 458',
  'M 530 524 L 578 524 L 604 498 L 618 498',
  'M 530 536 L 588 536 L 610 558 L 610 580',
  'M 530 548 L 562 548 L 592 578 L 592 600',
  'M 522 560 L 522 586 L 554 618 L 590 618',
  'M 500 560 L 500 606 L 524 630 L 524 685',
  'M 488 560 L 488 610 L 510 632 L 510 685',
  'M 474 552 L 456 570 L 456 618 L 482 644 L 482 685',
  'M 466 560 L 442 584 L 442 628 L 466 652 L 466 685',
];

const MOBILE_PADS = [
  [466, 438],
  [486, 432],
  [524, 434],
  [546, 440],
  [414, 446],
  [408, 496],
  [404, 572],
  [590, 458],
  [618, 498],
  [610, 580],
  [592, 600],
  [590, 618],
];

/**
 * Adapted vertical mobile composition starting sealed with Hand + Chip only;
 * tapping the chip flips it in 3D to unfurl the center copper corridor and
 * all 12 alternating tiles.
 */
export function MobileCircuitView({
  isUnfurled,
  isFlipping = false,
  selectedPanelId,
  skipIntro = false,
  onSelectPanel,
  onSelectChip,
}: MobileCircuitViewProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[520px] px-3 md:hidden ${
        isUnfurled
          ? 'pt-24 pb-16'
          : 'flex min-h-[100dvh] flex-col justify-center py-6'
      }`}
    >
      {/* Top artwork stage: Hand + Central Chip */}
      <div className="relative mx-auto aspect-[10/9.5] w-full max-w-[420px]">
        {/* Floating decorative dots (shown after chip flips open) */}
        {isUnfurled && (
          <>
            <motion.div
              initial={skipIntro ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: skipIntro ? 0 : 0.2 }}
              className="pointer-events-none absolute top-14 right-6 flex gap-3.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-ink/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/90" />
            </motion.div>
            <div className="pointer-events-none absolute top-11 left-6 flex gap-5">
              <motion.span
                animate={{ opacity: [0.95, 0.45, 0.95], scale: [1, 1.15, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-copper/90"
              />
              <motion.span
                animate={{ opacity: [0.55, 0.95, 0.55] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-copper/90"
              />
            </div>

            <motion.div
              initial={skipIntro ? false : { opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pointer-events-none absolute top-[54%] left-3"
            >
              <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
                <circle cx="18" cy="18" r="2.2" fill="var(--palette-ink)" />
                <circle cx="18" cy="7" r="2.2" fill="var(--palette-ink)" />
                <circle cx="18" cy="29" r="2.2" fill="var(--palette-ink)" />
                <circle cx="7" cy="18" r="2.2" fill="var(--palette-ink)" />
                <circle cx="29" cy="18" r="2.2" fill="var(--palette-ink)" />
              </svg>
            </motion.div>
            <div className="pointer-events-none absolute top-[48%] right-5 flex flex-col gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-ink/85" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink/85" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink/85" />
            </div>
          </>
        )}

        {/* Hand Illustration with synchronized flick-lift animation on chip flip */}
        <motion.div
          initial={skipIntro ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipIntro ? 0.25 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-12 -left-4 z-25 w-[76%]"
        >
          <motion.img
            animate={
              isFlipping
                ? { y: [0, -18, -4, 0], rotate: [0, -3, 0.6, 0], scale: [1, 1.03, 1] }
                : { y: [0, 3, 0], rotate: 0, scale: 1 }
            }
            transition={
              isFlipping
                ? { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                : { duration: 8.5, repeat: Infinity, ease: 'easeInOut' }
            }
            src={assetUrl('/assets/hand-risograph.png')}
            alt="Human hand holding central silicon microchip"
            className="h-auto w-full object-contain transition-[filter] duration-500"
            style={{
              filter: 'var(--palette-hand-filter) drop-shadow(0 12px 18px rgba(10,8,12,0.55))',
              maskImage: 'linear-gradient(to right, transparent 0%, black 10%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%)',
            }}
          />
        </motion.div>

        {/* Central Chip ambient glow */}
        <motion.div
          animate={{
            opacity: isFlipping ? 0.95 : [0.35, 0.72, 0.35],
            scale: isFlipping ? [1, 1.15, 1] : 1,
          }}
          transition={{ duration: isFlipping ? 0.7 : 4, repeat: isFlipping ? 0 : Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[48%] w-[54%] -translate-x-1/2 rounded-xl"
          style={{
            background:
              'radial-gradient(circle at 55% 65%, color-mix(in srgb, var(--palette-accent) 28%, transparent) 0%, transparent 72%)',
          }}
        />

        {/* Central 3D Flippable Chip */}
        <motion.button
          type="button"
          initial={skipIntro ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: skipIntro ? 0.2 : 0.75, delay: skipIntro ? 0 : 0.12 }}
          onClick={onSelectChip}
          aria-label={
            isUnfurled
              ? 'About AEGIS — Inspect Central Core'
              : 'Tap chip to flip open and unfurl all AEGIS sections'
          }
          className="absolute bottom-2 left-1/2 z-20 h-[44%] w-[48%] -translate-x-1/2 cursor-pointer active:scale-[0.98]"
          style={{ perspective: '1000px' }}
        >
          {isFlipping && (
            <motion.div
              initial={{ opacity: 0.9, scale: 0.85 }}
              animate={{ opacity: 0, scale: 2.0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-[12px] border-2 border-copper"
            />
          )}

          <motion.div
            initial={false}
            animate={{ rotateY: isUnfurled || isFlipping ? 180 : 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full"
          >
            {/* Front Sealed Chip Lid */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[10px] border border-copper/60 bg-obsidian shadow-[0_12px_30px_rgba(10,8,12,0.78)]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'radial-gradient(circle at 60% 42%, color-mix(in srgb, var(--palette-muted) 22%, transparent) 0%, color-mix(in srgb, var(--palette-surface-alt) 94%, transparent) 44%, var(--palette-surface) 84%)',
              }}
            >
              <svg viewBox="0 0 325 290" className="h-full w-full" fill="none">
                <path d="M 36 46 L 36 26 L 56 26" stroke="var(--palette-accent)" strokeWidth="2.2" />
                <path d="M 269 26 L 289 26 L 289 46" stroke="var(--palette-accent)" strokeWidth="2.2" />
                <path d="M 36 202 L 36 222 L 56 222" stroke="var(--palette-accent)" strokeWidth="2.2" />
                <path d="M 269 222 L 289 222 L 289 202" stroke="var(--palette-accent)" strokeWidth="2.2" />
                <circle
                  cx="162.5"
                  cy="118"
                  r="48"
                  fill="color-mix(in srgb, var(--palette-surface) 92%, transparent)"
                  stroke="var(--palette-accent)"
                  strokeWidth="2"
                  opacity="0.88"
                />
                <path
                  d="M 162.5 86 L 185 140 L 173 140 L 168 128 L 157 128 L 152 140 L 140 140 Z M 162.5 103 L 159 117 L 166 117 Z"
                  fill="var(--palette-ink)"
                />
              </svg>
              <div className="pointer-events-none absolute right-2 bottom-1.5 left-2 flex items-center justify-between rounded-[3px] border border-copper/65 bg-obsidian/92 px-2 py-0.5 text-[8.5px] tracking-[0.12em] text-ink uppercase">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-copper" />
                  <span>Tap to Unfurl</span>
                </span>
                <span className="text-copper">Flip ›</span>
              </div>
            </div>

            {/* Back Revealed PCB Die */}
            <div
              className="relative h-full w-full overflow-hidden rounded-[10px] border border-copper/45 bg-obsidian shadow-[0_10px_26px_rgba(10,8,12,0.72)]"
              style={{
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <svg
                viewBox={`${CENTRAL_CHIP_BOUNDS.x} ${CENTRAL_CHIP_BOUNDS.y} ${CENTRAL_CHIP_BOUNDS.width} ${CENTRAL_CHIP_BOUNDS.height}`}
                className="h-full w-full"
                fill="none"
              >
                <radialGradient id="mobileCornerFlare" cx="94%" cy="90%" r="36%">
                  <stop offset="0%" stopColor="var(--palette-ink)" stopOpacity="0.95" />
                  <stop offset="24%" stopColor="var(--palette-accent)" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="var(--palette-accent)" stopOpacity="0" />
                </radialGradient>
                <rect
                  x={CENTRAL_CHIP_BOUNDS.x}
                  y={CENTRAL_CHIP_BOUNDS.y}
                  width={CENTRAL_CHIP_BOUNDS.width}
                  height={CENTRAL_CHIP_BOUNDS.height}
                  fill="url(#mobileCornerFlare)"
                  opacity={0.55}
                />
                <g stroke="var(--palette-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {MOBILE_CHIP_TRACES.map((d, idx) => (
                    <motion.path
                      key={idx}
                      d={d}
                      initial={skipIntro ? false : { pathLength: 0, opacity: 0.35 }}
                      animate={isUnfurled ? { pathLength: 1, opacity: 0.92 } : { pathLength: 0, opacity: 0.35 }}
                      transition={{
                        pathLength: {
                          duration: skipIntro ? 0 : 0.9,
                          delay: skipIntro ? 0 : 0.2 + idx * 0.03,
                          ease: 'easeOut',
                        },
                        opacity: { duration: 0.3 },
                      }}
                    />
                  ))}
                </g>
                {MOBILE_PADS.map(([cx, cy], idx) => (
                  <motion.circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={3.8}
                    fill="var(--palette-accent)"
                    initial={skipIntro ? false : { scale: 0, opacity: 0 }}
                    animate={isUnfurled ? { scale: 1, opacity: 0.95 } : { scale: 0, opacity: 0 }}
                    transition={{ delay: skipIntro ? 0 : 0.4 + idx * 0.03, duration: 0.25 }}
                  />
                ))}
                <rect x={474} y={504} width={56} height={56} rx={2} fill="var(--palette-surface)" stroke="var(--palette-accent)" strokeWidth={2} />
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
                  r={4.5}
                  fill="var(--palette-accent)"
                  animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.22, 0.9] }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 648 646 L 650 660 L 664 662 L 650 664 L 648 678 L 646 664 L 632 662 L 646 660 Z"
                  fill="var(--palette-ink)"
                  animate={{ opacity: [0.5, 0.95, 0.5], scale: [0.95, 1.12, 0.95] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>
              <div className="pointer-events-none absolute right-2 bottom-1.5 left-2 flex items-center justify-between rounded-[3px] border border-copper/55 bg-obsidian/90 px-2 py-0.5 text-[8.5px] tracking-[0.14em] text-ink uppercase">
                <span>00 · About</span>
                <span className="text-copper">Open →</span>
              </div>
            </div>
          </motion.div>
        </motion.button>
      </div>

      {/* Unfurled Mobile Branches & Corridor (hidden until first chip flip) */}
      {isUnfurled && (
        <>
          <motion.div
            initial={skipIntro ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: skipIntro ? 0 : 0.15 }}
            className="mt-2 mb-1 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2 border border-copper/40 bg-obsidian/85 px-3 py-1 text-[9px] tracking-[0.16em] text-ink/85 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span>Tap core chip above or any card below</span>
            </div>
          </motion.div>

          <div className="relative -mt-2">
            {/* Continuous twin vertical circuit lines inside open center channel */}
            <div
              className="pointer-events-none absolute top-0 bottom-4 left-1/2 z-0 flex w-4 -translate-x-1/2 justify-center gap-1.5"
              aria-hidden="true"
            >
              <motion.div
                initial={skipIntro ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: skipIntro ? 0 : 1.1, delay: skipIntro ? 0 : 0.15, ease: 'easeOut' }}
                style={{ transformOrigin: 'top center' }}
                className="relative h-full w-[1.5px] bg-copper/90"
              >
                <motion.span
                  animate={{ top: ['0%', '98%'] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full bg-ink shadow-[0_0_8px_var(--palette-accent)]"
                />
              </motion.div>

              <motion.div
                initial={skipIntro ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: skipIntro ? 0 : 1.2, delay: skipIntro ? 0 : 0.25, ease: 'easeOut' }}
                style={{ transformOrigin: 'top center' }}
                className="relative h-full w-[1.5px] bg-copper-muted/75"
              >
                <motion.span
                  animate={{ top: ['0%', '98%'] }}
                  transition={{ duration: 6.8, delay: 2.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-1/2 h-2.5 w-1 -translate-x-1/2 rounded-full bg-copper-bright shadow-[0_0_6px_var(--palette-accent)]"
                />
              </motion.div>
            </div>

            <div className="relative z-10 flex flex-col gap-7 pt-6">
              {VISUAL_PANELS.map((panel, index) => {
                const alignRight = index % 2 === 1;
                const isSelected = selectedPanelId === panel.id;
                const branchPath = 'M 0 28 Q 22 28 32 16 T 64 16';

                return (
                  <motion.div
                    key={panel.id}
                    initial={skipIntro ? false : { opacity: 0, y: 16, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.45,
                      delay: skipIntro ? 0 : Math.min(index * 0.05, 0.35),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative flex items-center ${
                      alignRight ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <MobileRowDecoration index={index} alignRight={alignRight} />

                    <svg
                      viewBox="0 0 64 48"
                      className={`pointer-events-none absolute top-1/2 z-10 h-12 w-[10%] -translate-y-1/2 ${
                        alignRight ? 'left-[48.5%]' : 'right-[48.5%] -scale-x-100'
                      }`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.path
                        d={branchPath}
                        stroke={isSelected ? 'var(--palette-ink)' : 'var(--palette-accent)'}
                        strokeWidth={isSelected ? 2.2 : 1.6}
                        opacity={isSelected ? 1 : 0.92}
                        initial={skipIntro ? false : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
                      />
                      <rect
                        x="18"
                        y="20"
                        width="6"
                        height="6"
                        fill="var(--palette-surface)"
                        stroke="var(--palette-accent)"
                        strokeWidth="1.2"
                      />
                      <circle r={isSelected ? 2.8 : 2.1} fill="var(--palette-ink)" opacity="0.95">
                        <animateMotion
                          dur={`${2.6 + (index % 3) * 0.5}s`}
                          begin={`${(index % 4) * 0.4}s`}
                          repeatCount="indefinite"
                          path={branchPath}
                        />
                      </circle>
                    </svg>

                    <button
                      type="button"
                      onClick={() => onSelectPanel(panel)}
                      className={`group relative w-[45%] cursor-pointer text-left transition-all active:scale-[0.98] ${
                        isSelected
                          ? 'ring-1 ring-ink'
                          : 'border border-ink/25 hover:border-copper/80'
                      }`}
                      style={{
                        boxShadow: isSelected
                          ? '0 0 24px color-mix(in srgb, var(--palette-accent) 45%, transparent)'
                          : '0 8px 22px rgba(10,8,12,0.55)',
                      }}
                    >
                      <div
                        className="w-full overflow-hidden"
                        style={{
                          aspectRatio: `${panel.width} / ${panel.height}`,
                          maxHeight: '160px',
                        }}
                      >
                        <PanelArtwork panel={panel} isHovered={isSelected} />
                      </div>
                      <div className="border-t border-copper/35 bg-obsidian/92 px-2 py-2">
                        <div className="flex items-center justify-between text-[8.5px] tracking-[0.14em] text-copper uppercase">
                          <span className="truncate">{panel.code}</span>
                          {panel.destinationType === 'external' && (
                            <ArrowUpRight className="h-3 w-3 shrink-0 text-ink/75" />
                          )}
                        </div>
                        <div className="mt-0.5 font-sans text-[11px] font-medium leading-tight text-ink">
                          {panel.title}
                        </div>
                        <div className="mt-1 text-[9.5px] leading-snug text-ink/70">
                          {panel.shortDescription}
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-ink/10 pt-1 text-[8px] tracking-[0.12em] text-copper uppercase">
                          <span className="min-w-0 truncate">{panel.category}</span>
                          <span className="shrink-0 whitespace-nowrap">Explore →</span>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
