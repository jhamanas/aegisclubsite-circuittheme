import type { VisualPanelConfig } from '../data/circuitConfig';

interface PanelArtworkProps {
  panel: VisualPanelConfig;
  isHovered: boolean;
}

/**
 * Renders the distinct visual artwork inside each panel, blending generated
 * risograph assets with grainy procedural SVG scientific plates so every
 * destination feels part of one unified archival artwork.
 */
export function PanelArtwork({ panel, isHovered }: PanelArtworkProps) {
  const { visualType, imageSrc, id } = panel;
  const noiseId = `noise-${id}`;

  // Photographic / generated risograph panels with layered vector overlays
  if (visualType === 'portrait' && imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#1D1819]">
        <img
          src={imageSrc}
          alt={panel.title}
          className="panel-grain h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* Subtle rust detail block & corner bracket echoing reference */}
        <div
          className="pointer-events-none absolute -bottom-1 left-[12%] h-5 w-8 opacity-85"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 91, 67, 0.8) 0%, rgba(23, 18, 24, 0.85) 100%)',
          }}
        />
      </div>
    );
  }

  if (visualType === 'handprint' && imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#6C7268]">
        <img
          src={imageSrc}
          alt={panel.title}
          className="panel-grain h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* White cursive / gesture telemetry arc overlaid across top */}
        <svg viewBox="0 0 140 140" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          <path
            d="M 10 38 C 28 24, 34 46, 52 34 C 66 24, 62 48, 78 36 C 94 24, 98 44, 118 28 C 128 20, 134 32, 138 26"
            stroke="#E7E3D8"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.88"
          />
          <rect x="2" y="2" width="136" height="136" stroke="#E7E3D8" strokeWidth="0.6" opacity="0.35" />
        </svg>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 140 140"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="3"
            seed={id.length * 7}
            result="grain"
          />
          <feColorMatrix
            type="matrix"
            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.42 0"
          />
        </filter>
        <pattern id={`scan-${id}`} width="140" height="4.5" patternUnits="userSpaceOnUse">
          <rect width="140" height="2" fill="#E7E3D8" opacity="0.52" />
          <rect y="2" width="140" height="2.5" fill="#171218" opacity="0.36" />
        </pattern>
      </defs>

      {visualType === 'fingerprint' && (
        <g>
          <rect width="140" height="140" fill="#5D6B5D" />
          <ellipse cx="70" cy="70" rx="58" ry="62" fill="#8C8C82" opacity="0.48" />
          <g transform="translate(68, 72)" fill="none" stroke="#171218" strokeLinecap="round">
            {[8, 13, 18, 23, 28, 33, 38, 43, 48].map((r, i) => (
              <ellipse
                key={r}
                rx={r * 0.72}
                ry={r * 1.05}
                strokeWidth={i % 2 === 0 ? 1.85 : 1.35}
                strokeDasharray={`${18 + i * 7} ${4 + (i % 3) * 3}`}
                transform={`rotate(${(i % 2 === 0 ? -4 : 3) + i * 0.8})`}
                opacity={0.86 - i * 0.04}
              />
            ))}
            <path d="M -2 -10 C 4 -18, 8 4, -2 12" strokeWidth="1.9" />
          </g>
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.85" />
        </g>
      )}

      {visualType === 'spectrum' && (
        <g>
          <rect width="140" height="140" fill="#6D7268" />
          {[14, 30, 48, 66, 84, 102, 120].map((yPos, i) => (
            <g key={yPos}>
              <line x1="0" y1={yPos} x2="140" y2={yPos} stroke="#171218" strokeWidth="1.2" opacity="0.5" />
              <path
                d={`M 0 ${yPos} Q 25 ${yPos - (8 + (i % 3) * 5)} 45 ${yPos} T 92 ${yPos} T 140 ${yPos}`}
                fill="#E7E3D8"
                opacity="0.88"
              />
              <path
                d={`M 0 ${yPos} Q 25 ${yPos + (6 + (i % 2) * 5)} 45 ${yPos} T 92 ${yPos} T 140 ${yPos}`}
                fill="#E7E3D8"
                opacity="0.72"
              />
            </g>
          ))}
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.65" />
        </g>
      )}

      {visualType === 'scanline-silhouette' && (
        <g>
          <rect width="140" height="140" fill="#6F7067" />
          {/* Dark stippled silhouette vessel/bust shape */}
          <path
            d="M 46 18 C 36 32, 42 46, 36 62 C 26 84, 24 114, 36 132 L 106 132 C 118 112, 114 82, 102 60 C 96 44, 102 28, 92 18 Z"
            fill="#1D191A"
            opacity="0.86"
          />
          <rect width="140" height="140" fill={`url(#scan-${id})`} opacity="0.78" />
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.85" />
        </g>
      )}

      {visualType === 'constellation-tall' && (
        <g>
          <rect width="140" height="140" fill="#696662" />
          {/* Dark subtle smoky wash inside left edge */}
          <path d="M 10 20 Q 52 58 28 118 L 88 128 Q 76 62 64 14 Z" fill="#1E191B" opacity="0.56" />
          {/* Connected white star-node constellation */}
          <g stroke="#E7E3D8" strokeWidth="1.25" opacity="0.92">
            <line x1="42" y1="16" x2="68" y2="30" />
            <line x1="68" y1="30" x2="54" y2="52" />
            <line x1="54" y1="52" x2="82" y2="66" />
            <line x1="82" y1="66" x2="50" y2="86" />
            <line x1="50" y1="86" x2="94" y2="102" />
            <line x1="94" y1="102" x2="38" y2="118" />
            <line x1="54" y1="52" x2="32" y2="74" />
            <line x1="32" y1="74" x2="50" y2="86" />
          </g>
          {[
            [42, 16, 3.2],
            [68, 30, 2.8],
            [54, 52, 3.8],
            [82, 66, 3.0],
            [32, 74, 2.6],
            [50, 86, 3.2],
            [94, 102, 4.4],
            [38, 118, 3.0],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#E7E3D8" />
          ))}
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.72" />
        </g>
      )}

      {visualType === 'interference' && (
        <g>
          <rect width="140" height="140" fill="#6F6B64" />
          {/* Vertical interference columns */}
          {[
            [18, 8, 92, 0.72],
            [30, 5, 76, 0.58],
            [42, 10, 104, 0.85],
            [56, 7, 88, 0.68],
            [70, 11, 108, 0.88],
            [86, 6, 82, 0.65],
            [98, 9, 98, 0.82],
            [114, 7, 86, 0.72],
          ].map(([x, w, h, op], idx) => (
            <rect
              key={idx}
              x={x}
              y={(140 - h) / 2 + (idx % 2 === 0 ? -4 : 6)}
              width={w}
              height={h}
              fill="#171218"
              opacity={op}
              rx={1}
            />
          ))}
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.92" />
        </g>
      )}

      {visualType === 'rec-pin' && (
        <g>
          {/* Upper REC box inside the composite panel */}
          <rect x="6" y="4" width="128" height="68" fill="#1A1418" stroke="#E7E3D8" strokeWidth="1.4" />
          {/* Copper human profile silhouette */}
          <path
            d="M 52 56 C 46 44, 52 28, 72 22 C 92 16, 108 26, 108 42 C 108 52, 98 58, 90 64 L 54 64 Z"
            fill="#D97850"
            opacity="0.92"
          />
          {/* REC label + live dot */}
          <circle cx="114" cy="58" r="4.5" fill="#D97850" />
          <text
            x="96"
            y="61"
            fill="#E7E3D8"
            fontSize="10.5"
            fontFamily="IBM Plex Mono, monospace"
            textAnchor="end"
            letterSpacing="1"
          >
            REC
          </text>
          {/* Copper teardrop location pin below */}
          <path
            d="M 70 84 C 90 84, 106 99, 106 116 C 106 130, 86 136, 70 136 C 54 136, 34 130, 34 116 C 34 99, 50 84, 70 84 Z"
            fill="#D97850"
            opacity={isHovered ? 1 : 0.92}
          />
          <circle cx="70" cy="116" r="11" fill="#171218" />
        </g>
      )}

      {visualType === 'network-square' && (
        <g>
          <rect width="140" height="140" fill="#524D4A" />
          <circle cx="72" cy="70" r="52" fill="#1D1719" opacity="0.65" />
          <g stroke="#E7E3D8" strokeWidth="1.15" opacity="0.86">
            <line x1="36" y1="32" x2="66" y2="26" />
            <line x1="66" y1="26" x2="98" y2="38" />
            <line x1="66" y1="26" x2="58" y2="58" />
            <line x1="58" y1="58" x2="92" y2="62" />
            <line x1="92" y1="62" x2="108" y2="90" />
            <line x1="58" y1="58" x2="40" y2="86" />
            <line x1="40" y1="86" x2="72" y2="96" />
            <line x1="72" y1="96" x2="108" y2="90" />
            <line x1="72" y1="96" x2="64" y2="118" />
            <line x1="92" y1="62" x2="72" y2="96" />
          </g>
          {[
            [36, 32, 3.2],
            [66, 26, 4.0],
            [98, 38, 3.2],
            [58, 58, 4.4],
            [92, 62, 3.6],
            [40, 86, 3.2],
            [72, 96, 4.2],
            [108, 90, 3.5],
            [64, 118, 2.8],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#E7E3D8" />
          ))}
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.78" />
        </g>
      )}

      {visualType === 'horizon-grain' && (
        <g>
          <rect width="140" height="140" fill="#5D5956" />
          <path d="M 0 112 Q 56 84 96 42 L 140 16 L 140 140 L 0 140 Z" fill="#171218" opacity="0.78" />
          <path d="M 18 140 Q 74 96 122 54" stroke="#A85B43" strokeWidth="1.2" opacity="0.45" fill="none" />
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.92" />
        </g>
      )}

      {visualType === 'serpentine' && (
        <g>
          <rect width="140" height="140" fill="#171218" />
          <path
            d="M 24 128 C 12 94, 46 84, 52 56 C 58 28, 28 24, 34 42 C 40 60, 74 36, 86 24 C 102 10, 124 28, 108 58 C 92 88, 66 92, 74 116 C 80 132, 114 122, 122 96"
            fill="none"
            stroke="#3CA368"
            strokeWidth="15"
            strokeLinecap="round"
            opacity="0.94"
          />
          <path
            d="M 24 128 C 12 94, 46 84, 52 56 C 58 28, 28 24, 34 42 C 40 60, 74 36, 86 24 C 102 10, 124 28, 108 58 C 92 88, 66 92, 74 116 C 80 132, 114 122, 122 96"
            fill="none"
            stroke="#164A35"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.45" />
        </g>
      )}

      {visualType === 'topographic' && (
        <g>
          <rect width="140" height="140" fill="#46403E" />
          <path
            d="M 24 110 C 12 80, 32 36, 68 22 C 102 10, 128 38, 118 76 C 110 108, 72 128, 42 124 Z"
            fill="#171218"
            opacity="0.72"
          />
          <g fill="none" stroke="#E7E3D8" strokeWidth="1.1" opacity="0.78">
            <path d="M 28 106 C 18 82, 36 42, 68 28 C 98 16, 120 42, 112 74 C 104 102, 70 120, 44 118 Z" />
            <path d="M 42 96 C 36 78, 48 52, 70 42 C 92 34, 106 52, 98 76 C 92 96, 68 108, 52 106 Z" />
            <path d="M 56 84 C 52 72, 60 58, 74 54 C 86 50, 92 62, 86 76 C 82 86, 68 92, 60 90 Z" />
            <path d="M 16 40 L 118 96" strokeWidth="0.7" strokeDasharray="3 3" opacity="0.45" />
          </g>
          <rect width="140" height="140" filter={`url(#${noiseId})`} opacity="0.82" />
        </g>
      )}
    </svg>
  );
}
