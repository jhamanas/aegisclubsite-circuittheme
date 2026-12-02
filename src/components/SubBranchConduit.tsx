import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getShortPanelLabel, VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';

interface SubBranchConduitProps {
  activeSlug: string;
  activePanel?: VisualPanelConfig;
  isCore: boolean;
}

/**
 * Renders the incoming copper circuit string entering the sub-branch page from
 * the parent matrix, plus a wrap-friendly connected node switcher rail so new
 * users can recognize and switch directly between all 13 club sections.
 */
export function SubBranchConduit({
  activeSlug,
  activePanel,
  isCore,
}: SubBranchConduitProps) {
  return (
    <div className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8">
      {/* Incoming copper string pattern showing parent-to-sub-branch entry */}
      <div className="relative h-12 w-full overflow-visible sm:h-14" aria-hidden="true">
        <svg
          viewBox="0 0 1000 72"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <motion.path
            d="M -40 0 L 44 0 Q 68 0 82 18 L 106 46 Q 118 60 140 60 L 960 60"
            stroke="var(--palette-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 0.92 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 18 0 L 18 28 Q 18 46 36 52 L 94 72 L 94 128"
            stroke="var(--palette-muted)"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.72 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 82 18 Q 108 14 142 36 L 340 36"
            stroke="var(--palette-ink)"
            strokeWidth="0.9"
            opacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          />

          <rect
            x="78"
            y="14"
            width="8"
            height="8"
            fill="var(--palette-surface)"
            stroke="var(--palette-accent)"
            strokeWidth="1.2"
          />
          <circle cx="82" cy="18" r="1.5" fill="var(--palette-ink)" />

          <circle r="2.8" fill="var(--palette-ink)" opacity="0.95">
            <animateMotion
              dur="3.4s"
              repeatCount="indefinite"
              path="M -40 0 L 44 0 Q 68 0 82 18 L 106 46 Q 118 60 140 60 L 960 60"
            />
          </circle>
        </svg>

        {/* Sub-branch origin badge */}
        <div className="pointer-events-none absolute top-2 left-[14%] flex items-center gap-2 text-[9px] tracking-[0.2em] text-copper uppercase sm:left-[15%]">
          <span className="h-1.5 w-1.5 rounded-full bg-copper shadow-[0_0_8px_var(--palette-accent)]" />
          <span>
            SECTION // {isCore ? 'About AEGIS Club' : activePanel?.title}
          </span>
        </div>
      </div>

      {/* Connected Section Switcher — wraps cleanly on desktop so all 13 sections stay visible */}
      <nav
        aria-label="Circuit Sub-Branch Switcher"
        className="relative -mt-2 mb-6 border border-copper/35 bg-obsidian/88 px-3 py-2.5 backdrop-blur-sm"
      >
        <div className="mb-2 flex items-center justify-between text-[9px] tracking-[0.18em] text-ink/65 uppercase">
          <span>Jump to any AEGIS section</span>
          <span className="text-copper">{VISUAL_PANELS.length + 1} Sections Connected</span>
        </div>

        <div className="relative flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {/* Core Origin Node */}
          <Link
            to="/node/core-processor"
            className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[10px] tracking-[0.12em] uppercase transition-all ${
              isCore
                ? 'border-copper bg-plum text-ink shadow-[0_0_14px_color-mix(in srgb, var(--palette-accent) 40%, transparent)]'
                : 'border-ink/20 bg-obsidian text-ink/75 hover:border-copper/75 hover:text-ink'
            }`}
          >
            <Cpu className="h-3 w-3 text-copper" />
            <span>00 · About</span>
          </Link>

          {/* All 12 Panel Branches with clear human-readable labels */}
          {VISUAL_PANELS.map((item, idx) => {
            const isActive = activeSlug === item.slug;
            const num = String(idx + 1).padStart(2, '0');
            const shortLabel = getShortPanelLabel(item.slug, item.title);

            if (item.destinationType === 'external') {
              return (
                <a
                  key={item.id}
                  href={item.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.title} — ${item.shortDescription}`}
                  className="relative z-10 inline-flex shrink-0 items-center gap-1.5 border border-ink/20 bg-obsidian px-2.5 py-1 text-[10px] tracking-[0.12em] text-ink/75 uppercase transition-all hover:border-copper/75 hover:text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-copper-muted" />
                  <span>{num} · {shortLabel}</span>
                  <ArrowUpRight className="h-2.5 w-2.5 text-copper" />
                </a>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.destinationUrl}
                title={`${item.title} — ${item.shortDescription}`}
                className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 text-[10px] tracking-[0.12em] uppercase transition-all ${
                  isActive
                    ? 'border-copper bg-plum text-ink shadow-[0_0_14px_color-mix(in srgb, var(--palette-accent) 45%, transparent)]'
                    : 'border-ink/20 bg-obsidian text-ink/75 hover:border-copper/75 hover:text-ink'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive
                      ? 'bg-ink shadow-[0_0_6px_var(--palette-ink)]'
                      : 'bg-copper/75'
                  }`}
                />
                <span>{num} · {shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
