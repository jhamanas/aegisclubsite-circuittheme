import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';

interface SubBranchConduitProps {
  activeSlug: string;
  activePanel?: VisualPanelConfig;
  isCore: boolean;
}

/**
 * Renders the incoming copper circuit string entering the sub-branch page from
 * the parent matrix, plus a connected circuit-node rail so users can switch
 * directly between all clickable items from any destination page.
 */
export function SubBranchConduit({
  activeSlug,
  activePanel,
  isCore,
}: SubBranchConduitProps) {
  return (
    <div className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8">
      {/* Incoming copper string pattern showing parent-to-sub-branch entry */}
      <div className="relative h-14 w-full overflow-visible sm:h-16" aria-hidden="true">
        <svg
          viewBox="0 0 1000 72"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          {/* Main incoming string from top-left parent circuit */}
          <motion.path
            d="M -40 0 L 44 0 Q 68 0 82 18 L 106 46 Q 118 60 140 60 L 960 60"
            stroke="#D97850"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 0.92 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Secondary harmonic parallel string branching into content below */}
          <motion.path
            d="M 18 0 L 18 28 Q 18 46 36 52 L 94 72 L 94 128"
            stroke="#A85B43"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.72 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Fine white telemetry thread parallel to entry */}
          <motion.path
            d="M 82 18 Q 108 14 142 36 L 340 36"
            stroke="#E7E3D8"
            strokeWidth="0.9"
            opacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          />

          {/* PCB square junction via on entry string */}
          <rect
            x="78"
            y="14"
            width="8"
            height="8"
            fill="#171218"
            stroke="#D97850"
            strokeWidth="1.2"
          />
          <circle cx="82" cy="18" r="1.5" fill="#E7E3D8" />

          {/* Traveling pulse along the incoming sub-branch string */}
          <circle r="2.8" fill="#E7E3D8" opacity="0.95">
            <animateMotion
              dur="3.4s"
              repeatCount="indefinite"
              path="M -40 0 L 44 0 Q 68 0 82 18 L 106 46 Q 118 60 140 60 L 960 60"
            />
          </circle>
        </svg>

        {/* Sub-branch origin badge */}
        <div className="pointer-events-none absolute top-2 left-[14%] flex items-center gap-2 text-[9px] tracking-[0.22em] text-[#D97850] uppercase sm:left-[15%]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D97850] shadow-[0_0_8px_#D97850]" />
          <span>
            SUB-BRANCH // {isCore ? 'AEGIS ABOUT' : activePanel?.code}
          </span>
        </div>
      </div>

      {/* Connected String Node Switcher Rail — switch directly between all clickable items */}
      <nav
        aria-label="Circuit Sub-Branch Switcher"
        className="relative -mt-3 mb-6 border border-[#D97850]/30 bg-[#171218]/82 px-3 py-2.5 backdrop-blur-sm"
      >
        <div className="mb-2 flex items-center justify-between text-[9px] tracking-[0.2em] text-[#E7E3D8]/60 uppercase">
          <span>Switch AEGIS Section</span>
          <span className="text-[#D97850]">{VISUAL_PANELS.length + 1} Connected</span>
        </div>

        <div className="relative flex items-center gap-2 overflow-x-auto pb-1">
          {/* Continuous copper string running behind node pills */}
          <div
            className="pointer-events-none absolute top-1/2 right-2 left-2 h-[1px] -translate-y-1/2 bg-[#D97850]/45"
            aria-hidden="true"
          />

          {/* Core Origin Node */}
          <Link
            to="/node/core-processor"
            className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-[10px] tracking-[0.15em] uppercase transition-all ${
              isCore
                ? 'border-[#D97850] bg-[#26151D] text-[#E7E3D8] shadow-[0_0_14px_rgba(217,120,80,0.4)]'
                : 'border-[#E7E3D8]/20 bg-[#171218] text-[#E7E3D8]/70 hover:border-[#D97850]/70 hover:text-[#E7E3D8]'
            }`}
          >
            <Cpu className="h-3 w-3 text-[#D97850]" />
            <span>00-ABOUT</span>
          </Link>

          {/* All 12 Clickable Panel Branches */}
          {VISUAL_PANELS.map((item) => {
            const isActive = activeSlug === item.slug;
            const shortCode = item.code.replace('AEGIS // ', '');

            if (item.destinationType === 'external') {
              return (
                <a
                  key={item.id}
                  href={item.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.title} (External Resource)`}
                  className="relative z-10 inline-flex shrink-0 items-center gap-1.5 border border-[#E7E3D8]/20 bg-[#171218] px-2.5 py-1.5 text-[10px] tracking-[0.14em] text-[#E7E3D8]/70 uppercase transition-all hover:border-[#D97850]/75 hover:text-[#E7E3D8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A85B43]" />
                  <span>{shortCode}</span>
                  <ArrowUpRight className="h-2.5 w-2.5 text-[#D97850]" />
                </a>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.destinationUrl}
                title={item.title}
                className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-all ${
                  isActive
                    ? 'border-[#D97850] bg-[#26151D] text-[#E7E3D8] shadow-[0_0_14px_rgba(217,120,80,0.45)]'
                    : 'border-[#E7E3D8]/20 bg-[#171218] text-[#E7E3D8]/70 hover:border-[#D97850]/75 hover:text-[#E7E3D8]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive
                      ? 'bg-[#E7E3D8] shadow-[0_0_6px_#E7E3D8]'
                      : 'bg-[#D97850]/70'
                  }`}
                />
                <span>{shortCode}</span>
                <span className="hidden text-[#E7E3D8]/55 md:inline">
                  · {item.title.split(' ')[0]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
