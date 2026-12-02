import { motion } from 'framer-motion';

/**
 * Renders the fine scientific annotations, sine waveform,
 * telemetry bar charts, molecular markers, wireframe geometry, and micro-labels
 * distributed across the SVG canvas layer with clean spacing around panels.
 */
export function DecorativeElement() {
  return (
    <g className="pointer-events-none select-none">
      {/* Sine waveform diagram on mid-left (cleanly above fingerprint panel) */}
      <g transform="translate(68, 602)" opacity={0.82}>
        <line x1="0" y1="16" x2="104" y2="16" stroke="var(--palette-ink)" strokeWidth={0.8} opacity={0.65} />
        <line x1="52" y1="0" x2="52" y2="32" stroke="var(--palette-ink)" strokeWidth={0.7} opacity={0.45} />
        <motion.path
          d="M 0 16 Q 13 2 26 16 T 52 16 T 78 16 T 104 16"
          fill="none"
          stroke="var(--palette-ink)"
          strokeWidth={1.15}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.7 }}
        />
        <motion.path
          d="M 0 16 Q 13 28 26 16 T 52 16 T 78 16 T 104 16"
          fill="none"
          stroke="var(--palette-ink)"
          strokeWidth={0.85}
          opacity={0.55}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.9 }}
        />
      </g>

      {/* Small outlined fingerprint sub-reticle below Handprint */}
      <g transform="translate(718, 672)" opacity={0.84}>
        <rect
          x="0"
          y="0"
          width="60"
          height="60"
          fill="rgba(23, 18, 24, 0.35)"
          stroke="var(--palette-ink)"
          strokeWidth={0.95}
        />
        <g transform="translate(30, 30)" stroke="var(--palette-ink)" fill="none" strokeWidth={0.75} opacity={0.78}>
          <ellipse rx="5" ry="7" />
          <ellipse rx="9" ry="12" strokeDasharray="16 4" />
          <ellipse rx="13" ry="17" strokeDasharray="22 5" />
          <ellipse rx="17" ry="21" strokeDasharray="14 6" />
        </g>
      </g>

      {/* Small telemetry bar charts beside Acoustic Spectrum */}
      <g transform="translate(836, 782)" opacity={0.88}>
        {[
          { y: 0, w: 46, color: 'var(--palette-ink)' },
          { y: 8, w: 30, color: 'var(--palette-ink)' },
          { y: 16, w: 54, color: 'var(--palette-accent)' },
          { y: 24, w: 22, color: 'var(--palette-ink)' },
          { y: 32, w: 40, color: 'var(--palette-accent)' },
          { y: 40, w: 18, color: 'var(--palette-ink)' },
          { y: 48, w: 48, color: 'var(--palette-ink)' },
          { y: 56, w: 26, color: 'var(--palette-muted)' },
        ].map((bar, i) => (
          <g key={i}>
            <rect x={0} y={bar.y} width={bar.w} height={3.5} fill={bar.color} />
            <rect x={bar.w + 4} y={bar.y} width={5} height={3.5} fill="var(--palette-ink)" opacity={0.45} />
          </g>
        ))}
      </g>

      {/* Small molecular node cluster between fingerprint & optical silhouette */}
      <g transform="translate(120, 836)" opacity={0.85}>
        <line x1="12" y1="18" x2="26" y2="8" stroke="var(--palette-ink)" strokeWidth={0.9} />
        <line x1="26" y1="8" x2="36" y2="22" stroke="var(--palette-ink)" strokeWidth={0.9} />
        <line x1="12" y1="18" x2="28" y2="34" stroke="var(--palette-ink)" strokeWidth={0.9} />
        <circle cx="12" cy="18" r="2.8" fill="var(--palette-ink)" />
        <circle cx="26" cy="8" r="2.2" fill="var(--palette-ink)" />
        <circle cx="36" cy="22" r="2.6" fill="var(--palette-accent)" />
        <circle cx="28" cy="34" r="2.2" fill="var(--palette-ink)" />
      </g>

      {/* Small ring + dotted vector near center-right */}
      <g transform="translate(662, 994)" opacity={0.82}>
        <circle cx="14" cy="16" r="11" fill="none" stroke="var(--palette-ink)" strokeWidth={1.1} />
        <circle cx="30" cy="24" r="2.2" fill="var(--palette-ink)" />
        <line x1="62" y1="18" x2="90" y2="0" stroke="var(--palette-ink)" strokeWidth={0.95} />
        <circle cx="62" cy="18" r="3" fill="var(--palette-ink)" />
        <circle cx="90" cy="0" r="2.5" fill="var(--palette-ink)" />
      </g>

      {/* Vertical micro-constellation below Signal Interference */}
      <g transform="translate(524, 1142)" opacity={0.7}>
        <polygon points="16,2 30,14 24,30 8,26 4,10" fill="none" stroke="var(--palette-accent)" strokeWidth={0.75} />
        <line x1="16" y1="2" x2="24" y2="30" stroke="var(--palette-muted)" strokeWidth={0.6} />
        <line x1="30" y1="14" x2="4" y2="10" stroke="var(--palette-muted)" strokeWidth={0.6} />
        <circle cx="16" cy="2" r="1.8" fill="var(--palette-accent)" />
        <circle cx="30" cy="14" r="1.8" fill="var(--palette-accent)" />
        <circle cx="24" cy="30" r="1.8" fill="var(--palette-accent)" />
        <circle cx="8" cy="26" r="1.8" fill="var(--palette-accent)" />
        <circle cx="4" cy="10" r="1.8" fill="var(--palette-accent)" />
      </g>

      {/* Bottom-left polyhedral wireframe & jagged waveforms next to serpentine */}
      <g transform="translate(244, 1218)" opacity={0.72}>
        <path
          d="M 10 0 L 14 28 L 22 4 L 28 34 L 36 8 L 40 36"
          fill="none"
          stroke="var(--palette-muted)"
          strokeWidth={0.9}
        />
        <path
          d="M 52 12 L 58 46 L 64 18 L 70 42 L 76 14"
          fill="none"
          stroke="var(--palette-accent)"
          strokeWidth={0.85}
        />
        <g transform="translate(36, 72)">
          <circle cx="16" cy="16" r="15" fill="none" stroke="var(--palette-muted)" strokeWidth={0.8} />
          <polygon points="16,2 29,22 3,22" fill="none" stroke="var(--palette-ink)" strokeWidth={0.65} opacity={0.65} />
          <polygon points="16,30 29,10 3,10" fill="none" stroke="var(--palette-accent)" strokeWidth={0.65} opacity={0.65} />
        </g>
      </g>

      {/* Far bottom-right dark chevron arrows & sine wave */}
      <g transform="translate(868, 1236)" opacity={0.45}>
        {[0, 14, 28, 42].map((dy) => (
          <path
            key={dy}
            d={`M 0 ${dy} L 12 ${dy + 7} L 0 ${dy + 14}`}
            fill="none"
            stroke="var(--palette-muted)"
            strokeWidth={1.6}
          />
        ))}
        <path
          d="M 52 24 C 66 4, 82 44, 96 24 C 108 8, 118 32, 126 24"
          fill="none"
          stroke="var(--palette-muted)"
          strokeWidth={1.1}
        />
      </g>

      {/* Subtle micro-text labels */}
      <text
        x="522"
        y="1296"
        fill="var(--palette-ink)"
        opacity={0.62}
        fontSize="7.2"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.6"
      >
        AEGIS // NODE
      </text>
      <text
        x="186"
        y="852"
        fill="var(--palette-ink)"
        opacity={0.55}
        fontSize="7"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="1.4"
      >
        AEGIS-TEAM
      </text>
    </g>
  );
}
