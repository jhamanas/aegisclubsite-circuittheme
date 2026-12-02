import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CANVAS_VIEWBOX,
  getShortPanelLabel,
  type VisualPanelConfig,
} from '../data/circuitConfig';
import { PanelArtwork } from './PanelArtwork';

interface VisualPanelProps {
  panel: VisualPanelConfig;
  index: number;
  isHovered: boolean;
  isConnectedToHovered: boolean;
  isSelected: boolean;
  skipIntro?: boolean;
  onHover: (id: string | null) => void;
  onSelect: (panel: VisualPanelConfig) => void;
}

export function VisualPanel({
  panel,
  index,
  isHovered,
  isConnectedToHovered,
  isSelected,
  skipIntro = false,
  onHover,
  onSelect,
}: VisualPanelProps) {
  const { position, width, height, borderVariant, decorativeMeta } = panel;

  const borderStyles =
    borderVariant === 'thin-white'
      ? 'border border-[#E7E3D8]/75'
      : borderVariant === 'subtle-copper'
        ? 'border border-[#D97850]/55'
        : borderVariant === 'open-corner'
          ? 'border border-[#E7E3D8]/25'
          : 'border border-[#E7E3D8]/20';

  const isBright = isHovered || isSelected || isConnectedToHovered;
  const shortNum = panel.code.match(/\d{2}/)?.[0] ?? '';
  const shortTitle = getShortPanelLabel(panel.slug, panel.title);
  const alignRightEdge = position.x > 640;
  const openTooltipAbove = position.y > 1060;

  return (
    <motion.div
      initial={skipIntro ? false : { opacity: 0, scale: 0.92, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: skipIntro ? 0.2 : 0.65,
        delay: skipIntro ? 0 : 0.55 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`absolute ${isHovered || isSelected ? 'z-30' : 'z-20'}`}
      style={{
        left: `${(position.x / CANVAS_VIEWBOX.width) * 100}%`,
        top: `${(position.y / CANVAS_VIEWBOX.height) * 100}%`,
        width: `${(width / CANVAS_VIEWBOX.width) * 100}%`,
        height: `${(height / CANVAS_VIEWBOX.height) * 100}%`,
      }}
    >
      <button
        type="button"
        onMouseEnter={() => onHover(panel.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(panel.id)}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(panel)}
        aria-label={`${panel.title} — ${panel.shortDescription}`}
        className={`group relative h-full w-full cursor-pointer text-left outline-none transition-all duration-300 ${
          panel.visualType === 'rec-pin' ? '' : borderStyles
        }`}
        style={{
          filter: isBright ? 'brightness(1.14) contrast(1.04)' : 'brightness(0.96)',
          boxShadow:
            panel.visualType === 'rec-pin'
              ? 'none'
              : isHovered || isSelected
                ? '0 0 22px rgba(217, 120, 80, 0.42), 0 0 0 1px rgba(217, 120, 80, 0.85)'
                : isConnectedToHovered
                  ? '0 0 14px rgba(217, 120, 80, 0.24), 0 0 0 1px rgba(217, 120, 80, 0.45)'
                  : '0 8px 20px rgba(10, 8, 12, 0.48)',
        }}
      >
        <PanelArtwork panel={panel} isHovered={isHovered} />

        {/* Subtle luminous sweep on hover */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isHovered || isSelected ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            boxShadow: 'inset 0 0 16px rgba(217, 120, 80, 0.3)',
            border: panel.visualType === 'rec-pin' ? 'none' : '1px solid rgba(217, 120, 80, 0.72)',
          }}
        />

        {/* Target Reticle overlay on Optical Silhouette panel */}
        {decorativeMeta?.targetReticle && (
          <svg
            viewBox="0 0 80 80"
            className="pointer-events-none absolute -bottom-[28%] -left-[28%] h-[68%] w-[68%]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="32" stroke="#D97850" strokeWidth="1.8" />
            <circle cx="40" cy="40" r="22" stroke="#D97850" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="11" stroke="#D97850" strokeWidth="1.4" />
            <circle cx="40" cy="40" r="3" fill="#D97850" />
            <line x1="2" y1="40" x2="78" y2="40" stroke="#D97850" strokeWidth="1.3" />
            <line x1="40" y1="2" x2="40" y2="78" stroke="#D97850" strokeWidth="1.3" />
          </svg>
        )}

        {/* Right-aligned vertical white dots (e.g., fingerprint / horizon panels) */}
        {decorativeMeta?.rightDots && (
          <div
            className="pointer-events-none absolute -right-3 bottom-1 flex flex-col gap-2.5"
            aria-hidden="true"
          >
            {Array.from({ length: decorativeMeta.rightDots }).map((_, i) => (
              <span
                key={i}
                className="block h-2 w-2 rounded-full bg-[#E7E3D8] shadow-[0_0_4px_rgba(231,227,216,0.35)]"
              />
            ))}
          </div>
        )}

        {/* Right-aligned orange dots beside Constellation panel */}
        {decorativeMeta?.rightOrangeDots && (
          <div
            className="pointer-events-none absolute top-[18%] -right-5 flex flex-col gap-4"
            aria-hidden="true"
          >
            {Array.from({ length: decorativeMeta.rightOrangeDots }).map((_, i) => (
              <span
                key={i}
                className="block h-3.5 w-3.5 rounded-full bg-[#D97850] shadow-[0_0_8px_rgba(217,120,80,0.45)]"
              />
            ))}
          </div>
        )}

        {/* Persistent always-visible compact node tag so new users recognize every branch */}
        <div
          className={`pointer-events-none absolute -bottom-2.5 z-30 flex items-center gap-1 whitespace-nowrap rounded-[3px] border px-1.5 py-0.5 text-[clamp(7.5px,0.68vw,9px)] tracking-[0.1em] uppercase backdrop-blur-sm transition-all duration-200 ${
            alignRightEdge ? 'right-0' : 'left-0'
          } ${
            isHovered || isSelected
              ? 'border-[#D97850] bg-[#26151D]/96 text-[#E7E3D8] shadow-[0_0_12px_rgba(217,120,80,0.45)]'
              : 'border-[#D97850]/55 bg-[#141116]/92 text-[#E7E3D8]/92 shadow-[0_4px_10px_rgba(0,0,0,0.55)]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isHovered || isSelected ? 'bg-[#E7E3D8]' : 'bg-[#D97850]'
            }`}
          />
          <span className="font-medium">
            {shortNum ? `${shortNum} · ` : ''}
            {shortTitle}
          </span>
          {panel.destinationType === 'external' ? (
            <ArrowUpRight className="h-2.5 w-2.5 shrink-0 text-[#D97850]" />
          ) : (
            <span className="shrink-0 text-[#D97850]/90">›</span>
          )}
        </div>

        {/* Hover Title & Telemetry Callout */}
        <div
          className={`pointer-events-none absolute z-40 min-w-[195px] max-w-[245px] border border-[#D97850]/70 bg-[#171218]/96 px-2.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.75)] backdrop-blur-sm transition-all duration-200 ${
            alignRightEdge ? 'right-0' : 'left-0'
          } ${
            openTooltipAbove ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+18px)]'
          } ${
            isHovered || isSelected
              ? 'translate-y-0 opacity-100'
              : 'translate-y-1 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-[9px] tracking-[0.18em] text-[#D97850] uppercase">
            <span>{panel.code}</span>
            {panel.destinationType === 'external' ? (
              <span className="inline-flex items-center gap-0.5 text-[#E7E3D8]/80">
                EXT <ArrowUpRight className="h-2.5 w-2.5" />
              </span>
            ) : (
              <span className="text-[#E7E3D8]/75">OPEN SECTION →</span>
            )}
          </div>
          <div className="mt-0.5 font-sans text-xs font-medium tracking-wide text-[#E7E3D8]">
            {panel.title}
          </div>
          <div className="mt-0.5 text-[10px] leading-snug text-[#E7E3D8]/75">
            {panel.shortDescription}
          </div>
        </div>
      </button>
    </motion.div>
  );
}
