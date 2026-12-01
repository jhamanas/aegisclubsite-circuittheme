import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CENTRAL_CHIP_BOUNDS, VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';
import { assetUrl } from '../utils/assetUrl';
import { PanelArtwork } from './PanelArtwork';

interface MobileCircuitViewProps {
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
 * Adapted vertical mobile composition with full circuit trace-drawing animations,
 * traveling luminous signal pulses, pulsing chip core, and subtle hand motion.
 */
export function MobileCircuitView({
  selectedPanelId,
  skipIntro = false,
  onSelectPanel,
  onSelectChip,
}: MobileCircuitViewProps) {
  return (
    <div className="relative mx-auto w-full max-w-[520px] px-4 pt-2 pb-16 md:hidden">
      {/* Top artwork stage: Hand + Central Chip */}
      <div className="relative mx-auto aspect-[10/9.5] w-full max-w-[420px]">
        {/* Floating decorative dots with subtle pulse */}
        <motion.div
          initial={skipIntro ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: skipIntro ? 0 : 0.2 }}
          className="pointer-events-none absolute top-14 right-6 flex gap-3.5"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#E7E3D8]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E7E3D8]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E7E3D8]/90" />
        </motion.div>
        <div className="pointer-events-none absolute top-11 left-6 flex gap-5">
          <motion.span
            animate={{ opacity: [0.95, 0.45, 0.95], scale: [1, 1.15, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-2 rounded-full bg-[#D97850]/90"
          />
          <motion.span
            animate={{ opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-2 rounded-full bg-[#D97850]/90"
          />
        </div>

        {/* Hand Illustration with subtle living float */}
        <motion.div
          initial={skipIntro ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipIntro ? 0.25 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -top-12 -left-4 z-25 w-[76%]"
        >
          <motion.img
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            src={assetUrl('/assets/hand-risograph.png')}
            alt="Human hand reaching toward central silicon microchip"
            className="h-auto w-full object-contain"
            style={{
              filter: 'drop-shadow(0 12px 18px rgba(10,8,12,0.55))',
              maskImage: 'linear-gradient(to right, transparent 0%, black 10%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%)',
            }}
          />
        </motion.div>

        {/* Central Chip ambient glow */}
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[48%] w-[54%] -translate-x-1/2 rounded-xl"
          style={{
            background:
              'radial-gradient(circle at 55% 65%, rgba(217, 120, 80, 0.28) 0%, transparent 72%)',
          }}
        />

        {/* Central Chip with animated radial traces, core die & star flare */}
        <motion.button
          type="button"
          initial={skipIntro ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: skipIntro ? 0.2 : 0.75, delay: skipIntro ? 0 : 0.12 }}
          onClick={onSelectChip}
          aria-label="About AEGIS Club — Inspect Central Club Core"
          className="absolute bottom-2 left-1/2 z-20 h-[44%] w-[48%] -translate-x-1/2 overflow-hidden rounded-[10px] border border-[#D97850]/45 bg-[#171218] shadow-[0_10px_26px_rgba(10,8,12,0.72)] active:scale-[0.98]"
        >
          <svg
            viewBox={`${CENTRAL_CHIP_BOUNDS.x} ${CENTRAL_CHIP_BOUNDS.y} ${CENTRAL_CHIP_BOUNDS.width} ${CENTRAL_CHIP_BOUNDS.height}`}
            className="h-full w-full"
            fill="none"
          >
            <radialGradient id="mobileCornerFlare" cx="94%" cy="90%" r="36%">
              <stop offset="0%" stopColor="#E7E3D8" stopOpacity="0.95" />
              <stop offset="24%" stopColor="#D97850" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D97850" stopOpacity="0" />
            </radialGradient>
            <rect
              x={CENTRAL_CHIP_BOUNDS.x}
              y={CENTRAL_CHIP_BOUNDS.y}
              width={CENTRAL_CHIP_BOUNDS.width}
              height={CENTRAL_CHIP_BOUNDS.height}
              fill="url(#mobileCornerFlare)"
              opacity={0.55}
            />
            <g stroke="#D97850" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {MOBILE_CHIP_TRACES.map((d, idx) => (
                <motion.path
                  key={idx}
                  d={d}
                  initial={skipIntro ? false : { pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 0.92 }}
                  transition={{
                    pathLength: {
                      duration: skipIntro ? 0 : 1.0,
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
                fill="#D97850"
                initial={skipIntro ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.95 }}
                transition={{ delay: skipIntro ? 0 : 0.45 + idx * 0.03, duration: 0.25 }}
              />
            ))}
            <rect x={474} y={504} width={56} height={56} rx={2} fill="#1A1318" stroke="#D97850" strokeWidth={2} />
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
              r={4.5}
              fill="#D97850"
              animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.22, 0.9] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 648 646 L 650 660 L 664 662 L 650 664 L 648 678 L 646 664 L 632 662 L 646 660 Z"
              fill="#E7E3D8"
              animate={{ opacity: [0.5, 0.95, 0.5], scale: [0.95, 1.12, 0.95] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.button>
      </div>

      {/* Central downward copper bus & alternating organic branches */}
      <div className="relative mt-2">
        <svg
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-1/2 h-full w-24 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.path
            d="M 46 0 L 46 1000"
            stroke="#D97850"
            strokeWidth="1.4"
            opacity="0.78"
            vectorEffect="non-scaling-stroke"
            initial={skipIntro ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: skipIntro ? 0 : 1.4, delay: skipIntro ? 0 : 0.35, ease: 'easeOut' }}
          />
          <motion.path
            d="M 54 0 L 54 1000"
            stroke="#A85B43"
            strokeWidth="1.1"
            opacity="0.6"
            vectorEffect="non-scaling-stroke"
            initial={skipIntro ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: skipIntro ? 0 : 1.5, delay: skipIntro ? 0 : 0.45, ease: 'easeOut' }}
          />
          {/* Continuous traveling signal sparks down the vertical trunk */}
          <ellipse rx="2.5" ry="5.5" fill="#E7E3D8" opacity="0.92">
            <animateMotion dur="5.2s" repeatCount="indefinite" path="M 46 0 L 46 1000" />
          </ellipse>
          <ellipse rx="2.2" ry="4.5" fill="#F3A683" opacity="0.82">
            <animateMotion dur="6.4s" begin="2.4s" repeatCount="indefinite" path="M 54 0 L 54 1000" />
          </ellipse>
        </svg>

        <div className="relative z-10 flex flex-col gap-7 pt-5">
          {VISUAL_PANELS.map((panel, index) => {
            const alignRight = index % 2 === 1;
            const isSelected = selectedPanelId === panel.id;
            const branchPath = 'M 0 24 Q 44 24 62 14 T 118 14';

            return (
              <motion.div
                key={panel.id}
                initial={skipIntro ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex items-center ${
                  alignRight ? 'justify-end pr-1' : 'justify-start pl-1'
                }`}
              >
                <svg
                  viewBox="0 0 120 48"
                  className={`pointer-events-none absolute top-1/2 h-12 w-28 -translate-y-1/2 ${
                    alignRight ? 'left-[48%]' : 'right-[48%] -scale-x-100'
                  }`}
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d={branchPath}
                    stroke={isSelected ? '#E7E3D8' : '#D97850'}
                    strokeWidth={isSelected ? 2 : 1.5}
                    opacity={isSelected ? 1 : 0.88}
                    initial={skipIntro ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
                  />
                  <rect
                    x="32"
                    y="19"
                    width="6"
                    height="6"
                    fill="#171218"
                    stroke="#D97850"
                    strokeWidth="1.1"
                  />
                  {/* Traveling spark along branch trace */}
                  <circle r={isSelected ? 3 : 2.1} fill="#E7E3D8" opacity="0.9">
                    <animateMotion
                      dur={`${3.0 + (index % 3) * 0.6}s`}
                      begin={`${(index % 4) * 0.45}s`}
                      repeatCount="indefinite"
                      path={branchPath}
                    />
                  </circle>
                </svg>

                <button
                  type="button"
                  onClick={() => onSelectPanel(panel)}
                  className={`group relative w-[60%] max-w-[240px] text-left transition-all active:scale-[0.98] ${
                    isSelected
                      ? 'ring-1 ring-[#E7E3D8]'
                      : 'border border-[#E7E3D8]/25 hover:border-[#D97850]/80'
                  }`}
                  style={{
                    boxShadow: isSelected
                      ? '0 0 24px rgba(217,120,80,0.45)'
                      : '0 8px 22px rgba(10,8,12,0.55)',
                  }}
                >
                  <div
                    className="w-full overflow-hidden"
                    style={{
                      aspectRatio: `${panel.width} / ${panel.height}`,
                      maxHeight: '185px',
                    }}
                  >
                    <PanelArtwork panel={panel} isHovered={isSelected} />
                  </div>
                  <div className="border-t border-[#D97850]/35 bg-[#171218]/92 px-2.5 py-2">
                    <div className="flex items-center justify-between text-[9px] tracking-[0.18em] text-[#D97850] uppercase">
                      <span>{panel.code}</span>
                      {panel.destinationType === 'external' && (
                        <ArrowUpRight className="h-3 w-3 text-[#E7E3D8]/75" />
                      )}
                    </div>
                    <div className="mt-0.5 font-sans text-xs font-medium text-[#E7E3D8]">
                      {panel.title}
                    </div>
                    <div className="mt-0.5 text-[10px] leading-snug text-[#E7E3D8]/70">
                      {panel.shortDescription}
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
