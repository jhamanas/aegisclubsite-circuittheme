import { motion } from 'framer-motion';

interface MobileRowDecorationProps {
  index: number;
  alignRight: boolean;
}

/**
 * Places authentic poster symbols, floating dots, waveforms, target reticles,
 * telemetry bars, and micro-labels inside the empty opposite half of each
 * alternating mobile row without interfering with tile taps.
 */
export function MobileRowDecoration({ index, alignRight }: MobileRowDecorationProps) {
  // When tile is right-aligned, empty space is on the left; otherwise on the right.
  const sideClasses = alignRight
    ? 'left-1 right-[53%]'
    : 'right-1 left-[53%]';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      className={`pointer-events-none absolute top-1/2 flex h-36 -translate-y-1/2 select-none items-center justify-center ${sideClasses}`}
      aria-hidden="true"
    >
      {index === 0 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <circle cx="22" cy="24" r="3.5" fill="var(--palette-ink)" opacity="0.9" />
          <circle cx="22" cy="40" r="3.5" fill="var(--palette-ink)" opacity="0.9" />
          <circle cx="22" cy="56" r="3.5" fill="var(--palette-ink)" opacity="0.9" />
          <circle cx="22" cy="72" r="3.5" fill="var(--palette-ink)" opacity="0.9" />
          <circle cx="82" cy="34" r="6" fill="var(--palette-accent)" opacity="0.88" />
          <circle cx="64" cy="76" r="4" fill="var(--palette-accent)" opacity="0.72" />
          <text
            x="40"
            y="92"
            fill="var(--palette-ink)"
            opacity="0.58"
            fontSize="7.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            AEGIS-TEAM
          </text>
        </svg>
      )}

      {index === 1 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <circle cx="26" cy="22" r="6.5" fill="var(--palette-accent)" opacity="0.9" />
          <circle cx="26" cy="48" r="6.5" fill="var(--palette-accent)" opacity="0.85" />
          <g transform="translate(14, 72)" opacity="0.85">
            <line x1="0" y1="14" x2="92" y2="14" stroke="var(--palette-ink)" strokeWidth="0.8" opacity="0.6" />
            <line x1="46" y1="0" x2="46" y2="28" stroke="var(--palette-ink)" strokeWidth="0.7" opacity="0.45" />
            <path
              d="M 0 14 Q 11.5 1 23 14 T 46 14 T 69 14 T 92 14"
              stroke="var(--palette-ink)"
              strokeWidth="1.2"
            />
            <path
              d="M 0 14 Q 11.5 26 23 14 T 46 14 T 69 14 T 92 14"
              stroke="var(--palette-ink)"
              strokeWidth="0.8"
              opacity="0.55"
            />
          </g>
        </svg>
      )}

      {index === 2 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(18, 22)" opacity="0.9">
            {[
              { y: 0, w: 46, color: 'var(--palette-ink)' },
              { y: 9, w: 30, color: 'var(--palette-ink)' },
              { y: 18, w: 56, color: 'var(--palette-accent)' },
              { y: 27, w: 22, color: 'var(--palette-ink)' },
              { y: 36, w: 42, color: 'var(--palette-accent)' },
              { y: 45, w: 50, color: 'var(--palette-ink)' },
              { y: 54, w: 26, color: 'var(--palette-muted)' },
            ].map((bar, i) => (
              <g key={i}>
                <rect x={0} y={bar.y} width={bar.w} height={3.6} fill={bar.color} />
                <rect x={bar.w + 5} y={bar.y} width={5} height={3.6} fill="var(--palette-ink)" opacity="0.45" />
              </g>
            ))}
          </g>
          <circle cx="96" cy="30" r="3" fill="var(--palette-ink)" opacity="0.88" />
          <circle cx="96" cy="46" r="3" fill="var(--palette-ink)" opacity="0.88" />
          <circle cx="96" cy="62" r="3" fill="var(--palette-ink)" opacity="0.88" />
        </svg>
      )}

      {index === 3 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(22, 16)" opacity="0.88">
            <line x1="14" y1="22" x2="32" y2="10" stroke="var(--palette-ink)" strokeWidth="1" />
            <line x1="32" y1="10" x2="46" y2="26" stroke="var(--palette-ink)" strokeWidth="1" />
            <line x1="14" y1="22" x2="34" y2="42" stroke="var(--palette-ink)" strokeWidth="1" />
            <circle cx="14" cy="22" r="3.2" fill="var(--palette-ink)" />
            <circle cx="32" cy="10" r="2.4" fill="var(--palette-ink)" />
            <circle cx="46" cy="26" r="3" fill="var(--palette-accent)" />
            <circle cx="34" cy="42" r="2.4" fill="var(--palette-ink)" />
          </g>
          <circle cx="24" cy="80" r="2.8" fill="var(--palette-ink)" opacity="0.82" />
          <circle cx="48" cy="88" r="2.8" fill="var(--palette-ink)" opacity="0.82" />
          <circle cx="74" cy="84" r="2.8" fill="var(--palette-ink)" opacity="0.82" />
          <circle cx="60" cy="98" r="2.8" fill="var(--palette-ink)" opacity="0.82" />
        </svg>
      )}

      {index === 4 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(18, 22)" opacity="0.84">
            <rect
              x="0"
              y="0"
              width="52"
              height="52"
              fill="rgba(23, 18, 24, 0.35)"
              stroke="var(--palette-ink)"
              strokeWidth="0.95"
            />
            <g transform="translate(26, 26)" stroke="var(--palette-ink)" strokeWidth="0.75" opacity="0.78">
              <ellipse rx="4.5" ry="6.5" />
              <ellipse rx="8.5" ry="11.5" strokeDasharray="14 4" />
              <ellipse rx="12.5" ry="16" strokeDasharray="18 5" />
            </g>
          </g>
          <circle cx="92" cy="36" r="9" stroke="var(--palette-ink)" strokeWidth="1" opacity="0.75" />
          <circle cx="94" cy="76" r="2.8" fill="var(--palette-accent)" opacity="0.9" />
          <line x1="76" y1="88" x2="94" y2="76" stroke="var(--palette-ink)" strokeWidth="0.9" opacity="0.7" />
        </svg>
      )}

      {index === 5 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(16, 18)" opacity="0.9">
            <circle cx="34" cy="34" r="26" stroke="var(--palette-accent)" strokeWidth="1.4" />
            <circle cx="34" cy="34" r="18" stroke="var(--palette-accent)" strokeWidth="1.2" />
            <circle cx="34" cy="34" r="9" stroke="var(--palette-accent)" strokeWidth="1.1" />
            <circle cx="34" cy="34" r="2.6" fill="var(--palette-accent)" />
            <line x1="2" y1="34" x2="66" y2="34" stroke="var(--palette-accent)" strokeWidth="1" />
            <line x1="34" y1="2" x2="34" y2="66" stroke="var(--palette-accent)" strokeWidth="1" />
          </g>
          <circle cx="98" cy="28" r="5" fill="var(--palette-accent)" opacity="0.9" />
          <circle cx="98" cy="50" r="5" fill="var(--palette-accent)" opacity="0.9" />
          <circle cx="98" cy="72" r="5" fill="var(--palette-accent)" opacity="0.9" />
        </svg>
      )}

      {index === 6 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(32, 22)" opacity="0.82">
            <polygon points="24,2 44,18 36,42 12,38 4,14" stroke="var(--palette-accent)" strokeWidth="1" />
            <line x1="24" y1="2" x2="36" y2="42" stroke="var(--palette-muted)" strokeWidth="0.7" />
            <line x1="44" y1="18" x2="4" y2="14" stroke="var(--palette-muted)" strokeWidth="0.7" />
            <circle cx="24" cy="2" r="2.4" fill="var(--palette-accent)" />
            <circle cx="44" cy="18" r="2.4" fill="var(--palette-accent)" />
            <circle cx="36" cy="42" r="2.4" fill="var(--palette-accent)" />
            <circle cx="12" cy="38" r="2.4" fill="var(--palette-accent)" />
            <circle cx="4" cy="14" r="2.4" fill="var(--palette-accent)" />
          </g>
          <circle cx="26" cy="86" r="3" fill="var(--palette-ink)" opacity="0.85" />
          <circle cx="88" cy="86" r="3" fill="var(--palette-ink)" opacity="0.85" />
        </svg>
      )}

      {index === 7 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          {/* 5-dot crosshair cluster */}
          <g transform="translate(46, 38)" opacity="0.92">
            <circle cx="0" cy="0" r="3.2" fill="var(--palette-ink)" />
            <circle cx="0" cy="-16" r="3.2" fill="var(--palette-ink)" />
            <circle cx="0" cy="16" r="3.2" fill="var(--palette-ink)" />
            <circle cx="-16" cy="0" r="3.2" fill="var(--palette-ink)" />
            <circle cx="16" cy="0" r="3.2" fill="var(--palette-ink)" />
          </g>
          <text
            x="22"
            y="88"
            fill="var(--palette-ink)"
            opacity="0.6"
            fontSize="7.2"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.4"
          >
            AEGIS // 07
          </text>
        </svg>
      )}

      {index === 8 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(24, 24)" opacity="0.68">
            {[0, 13, 26, 39].map((dy) => (
              <path
                key={dy}
                d={`M 0 ${dy} L 11 ${dy + 6.5} L 0 ${dy + 13}`}
                stroke="var(--palette-accent)"
                strokeWidth="1.5"
              />
            ))}
            <path
              d="M 32 24 C 44 6, 58 42, 70 24 C 80 10, 88 30, 96 24"
              stroke="var(--palette-muted)"
              strokeWidth="1.2"
            />
          </g>
          <circle cx="88" cy="86" r="3.5" fill="var(--palette-ink)" opacity="0.85" />
        </svg>
      )}

      {index === 9 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g transform="translate(18, 18)" opacity="0.78">
            <path
              d="M 4 0 L 9 28 L 17 4 L 23 34 L 31 8 L 36 34"
              stroke="var(--palette-muted)"
              strokeWidth="1"
            />
            <path
              d="M 46 8 L 52 40 L 58 14 L 64 38 L 70 10"
              stroke="var(--palette-accent)"
              strokeWidth="0.95"
            />
            <g transform="translate(36, 48)">
              <circle cx="16" cy="16" r="15" stroke="var(--palette-muted)" strokeWidth="0.9" />
              <polygon points="16,2 29,22 3,22" stroke="var(--palette-ink)" strokeWidth="0.75" opacity="0.7" />
              <polygon points="16,30 29,10 3,10" stroke="var(--palette-accent)" strokeWidth="0.75" opacity="0.7" />
            </g>
          </g>
        </svg>
      )}

      {index === 10 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <g opacity="0.85">
            {[22, 36, 50, 64, 78].map((cx) => (
              <circle key={cx} cx={cx} cy={38} r="2.4" fill="var(--palette-accent)" />
            ))}
            <line x1="22" y1="54" x2="88" y2="54" stroke="var(--palette-ink)" strokeWidth="0.8" strokeDasharray="3 2 6 2" opacity="0.55" />
            <line x1="22" y1="62" x2="72" y2="62" stroke="var(--palette-ink)" strokeWidth="0.8" strokeDasharray="5 2 2 3" opacity="0.45" />
            <text
              x="22"
              y="82"
              fill="var(--palette-ink)"
              opacity="0.6"
              fontSize="7.2"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="1.4"
            >
              CTF // ARENA
            </text>
          </g>
        </svg>
      )}

      {index === 11 && (
        <svg viewBox="0 0 120 110" className="h-28 w-28" fill="none">
          <circle cx="48" cy="40" r="22" stroke="var(--palette-ink)" strokeWidth="0.85" strokeDasharray="6 4" opacity="0.55" />
          <circle cx="48" cy="40" r="12" stroke="var(--palette-accent)" strokeWidth="1" opacity="0.75" />
          <circle cx="88" cy="24" r="3" fill="var(--palette-ink)" opacity="0.85" />
          <circle cx="88" cy="40" r="3" fill="var(--palette-ink)" opacity="0.85" />
          <circle cx="88" cy="56" r="3" fill="var(--palette-ink)" opacity="0.85" />
          <text
            x="22"
            y="84"
            fill="var(--palette-ink)"
            opacity="0.62"
            fontSize="7.2"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.5"
          >
            AEGIS // NODE
          </text>
        </svg>
      )}
    </motion.div>
  );
}
