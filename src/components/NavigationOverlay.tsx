import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Maximize2, Minimize2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getShortPanelLabel, VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';
import { AegisBrandBadge } from './AegisBrandBadge';

interface NavigationOverlayProps {
  activePanel: VisualPanelConfig | null;
  chipHovered: boolean;
  fitViewport?: boolean;
  onToggleFitViewport?: () => void;
  onHighlightPanel?: (id: string | null) => void;
  onSelectPanel: (panel: VisualPanelConfig) => void;
  onSelectChip: () => void;
}

const SECTION_GROUPS: Array<{ label: string; slugs: string[] }> = [
  { label: 'People & Organization', slugs: ['members', 'teams', 'founders', 'faculty'] },
  { label: 'Events, Hackathons & CTFs', slugs: ['events', 'sandbox', 'glitchcraft', 'ctf-challenges'] },
  { label: 'Gallery, Awards & Connect', slugs: ['gallery', 'achievements', 'location', 'contact'] },
];

const QUICK_DOCK_SLUGS = [
  'members',
  'teams',
  'events',
  'sandbox',
  'glitchcraft',
  'gallery',
  'achievements',
  'ctf-challenges',
  'contact',
];

export function NavigationOverlay({
  activePanel,
  chipHovered,
  fitViewport = false,
  onToggleFitViewport,
  onHighlightPanel,
  onSelectPanel,
  onSelectChip,
}: NavigationOverlayProps) {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (e.key === 'Escape' && directoryOpen) {
        setDirectoryOpen(false);
        return;
      }

      if ((e.key === '/' && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setDirectoryOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [directoryOpen]);

  const panelBySlug = useMemo(
    () => new Map(VISUAL_PANELS.map((panel) => [panel.slug, panel])),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return SECTION_GROUPS.map((group) => ({
      label: group.label,
      items: group.slugs
        .map((slug) => panelBySlug.get(slug))
        .filter((panel): panel is VisualPanelConfig => {
          if (!panel) return false;
          if (!normalizedQuery) return true;
          return (
            panel.title.toLowerCase().includes(normalizedQuery) ||
            panel.code.toLowerCase().includes(normalizedQuery) ||
            panel.category.toLowerCase().includes(normalizedQuery) ||
            panel.shortDescription.toLowerCase().includes(normalizedQuery)
          );
        }),
    })).filter((group) => group.items.length > 0);
  }, [normalizedQuery, panelBySlug]);

  const aboutMatches =
    !normalizedQuery ||
    'about aegis core dsce mission overview'.includes(normalizedQuery);

  return (
    <>
      {/* Top-left AEGIS club emblem + newcomer orientation cue */}
      <div className="absolute top-3 left-3 z-40 flex flex-col items-start gap-1.5 md:fixed">
        <AegisBrandBadge subtitle="DSCE CYBER SECURITY" />
        <div className="pointer-events-none hidden items-center gap-1.5 border border-[#E7E3D8]/15 bg-[#141116]/82 px-2.5 py-1 text-[9px] tracking-[0.14em] text-[#E7E3D8]/80 uppercase backdrop-blur-md lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D97850] shadow-[0_0_6px_#D97850]" />
          <span>Click any labeled circuit node or jump below</span>
        </div>
      </div>

      {/* Top-right technical controls & bus telemetry */}
      <div className="absolute top-3 right-3 z-40 flex flex-col items-end gap-1.5 md:fixed">
        <div className="flex items-center gap-1.5">
          {onToggleFitViewport && (
            <button
              type="button"
              onClick={onToggleFitViewport}
              title={fitViewport ? 'Switch to scrollable poster scale' : 'Fit entire poster inside screen'}
              className="hidden cursor-pointer items-center gap-1.5 border border-[#E7E3D8]/25 bg-[#171218]/88 px-2.5 py-1.5 text-[10px] tracking-[0.16em] text-[#E7E3D8]/88 uppercase backdrop-blur-md transition-colors hover:border-[#D97850]/75 hover:text-[#E7E3D8] md:flex"
            >
              {fitViewport ? (
                <>
                  <Maximize2 className="h-3 w-3 text-[#D97850]" />
                  <span>Full Scale</span>
                </>
              ) : (
                <>
                  <Minimize2 className="h-3 w-3 text-[#D97850]" />
                  <span>Fit Poster</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setDirectoryOpen((v) => !v)}
            className="flex cursor-pointer items-center gap-2 border border-[#D97850]/60 bg-[#171218]/90 px-2.5 py-1.5 text-[10px] tracking-[0.16em] text-[#E7E3D8] uppercase backdrop-blur-md transition-colors hover:border-[#D97850] hover:bg-[#26151D] hover:text-[#E7E3D8]"
          >
            <Compass className="h-3.5 w-3.5 text-[#D97850]" />
            <span>All Sections ({VISUAL_PANELS.length + 1})</span>
            <kbd className="hidden border border-[#E7E3D8]/20 px-1 py-0.5 text-[8px] text-[#E7E3D8]/55 sm:inline">
              /
            </kbd>
          </button>
        </div>

        {/* Live bus telemetry whisper */}
        <div className="pointer-events-none hidden items-center gap-2 border border-[#E7E3D8]/15 bg-[#171218]/80 px-2.5 py-1 text-[9px] tracking-[0.16em] text-[#E7E3D8]/78 uppercase backdrop-blur-md sm:flex">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              activePanel || chipHovered ? 'bg-[#D97850] shadow-[0_0_8px_#D97850]' : 'bg-[#3CA368]'
            }`}
          />
          <span>
            {activePanel
              ? `${activePanel.code} — ${activePanel.title}`
              : chipHovered
                ? '00-ABOUT // ABOUT AEGIS CLUB'
                : 'READY // SELECT ANY NODE'}
          </span>
        </div>
      </div>

      {/* Desktop Floating Quick-Jump Dock for instant 1-click navigation from anywhere */}
      <nav
        aria-label="Quick Section Navigator"
        className="fixed bottom-3 left-1/2 z-40 hidden w-max max-w-[96vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1 border border-[#D97850]/45 bg-[#141116]/94 px-2 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.72)] backdrop-blur-md md:flex"
      >
        <button
          type="button"
          onClick={onSelectChip}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[#D97850]/50 bg-[#26151D]/80 px-2 py-1 text-[9px] tracking-[0.12em] whitespace-nowrap text-[#E7E3D8] uppercase transition-colors hover:border-[#D97850] hover:bg-[#D97850] hover:text-[#171218]"
        >
          <Cpu className="h-3 w-3 text-[#D97850]" />
          <span>About</span>
        </button>

        {QUICK_DOCK_SLUGS.map((slug) => {
          const panel = panelBySlug.get(slug);
          if (!panel) return null;
          const isHighlighted = activePanel?.id === panel.id;
          const shortLabel = getShortPanelLabel(slug, panel.title);

          return (
            <button
              key={panel.id}
              type="button"
              onMouseEnter={() => onHighlightPanel?.(panel.id)}
              onMouseLeave={() => onHighlightPanel?.(null)}
              onClick={() => onSelectPanel(panel)}
              title={`${panel.title} — ${panel.shortDescription}`}
              className={`shrink-0 cursor-pointer border px-1.5 py-1 text-[9px] tracking-[0.1em] whitespace-nowrap uppercase transition-colors ${
                isHighlighted
                  ? 'border-[#D97850] bg-[#26151D] text-[#E7E3D8]'
                  : 'border-transparent text-[#E7E3D8]/82 hover:border-[#D97850]/55 hover:bg-[#1D1819] hover:text-[#E7E3D8]'
              }`}
            >
              {shortLabel}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setDirectoryOpen(true)}
          className="shrink-0 cursor-pointer border border-[#E7E3D8]/25 px-2 py-1 text-[9px] tracking-[0.1em] whitespace-nowrap text-[#D97850] uppercase transition-colors hover:border-[#D97850] hover:bg-[#26151D]"
        >
          + All
        </button>
      </nav>

      {/* Searchable, Categorized Circuit Directory Drawer */}
      <AnimatePresence>
        {directoryOpen && (
          <motion.aside
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-14 right-3 z-50 flex max-h-[78vh] w-[min(92vw,370px)] flex-col border border-[#D97850]/60 bg-[#141116]/96 shadow-[0_22px_56px_rgba(0,0,0,0.82)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-[#D97850]/30 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#D97850] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>Explore AEGIS Sections</span>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close section directory"
                className="cursor-pointer p-1 text-[#E7E3D8]/65 hover:text-[#E7E3D8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Instant Section Filter */}
            <div className="border-b border-[#E7E3D8]/10 px-3 py-2">
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#D97850]/80" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find members, SANDBOX, CTFs, contact..."
                  className="w-full border border-[#E7E3D8]/20 bg-[#0C3024]/30 py-1.5 pr-7 pl-8 text-[11px] text-[#E7E3D8] placeholder:text-[#E7E3D8]/40 focus:border-[#D97850] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear filter"
                    className="absolute right-2 cursor-pointer text-[#E7E3D8]/55 hover:text-[#E7E3D8]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </label>
            </div>

            <div className="overflow-y-auto p-2.5">
              {aboutMatches && (
                <button
                  type="button"
                  onClick={() => {
                    setDirectoryOpen(false);
                    onSelectChip();
                  }}
                  className="mb-3 flex w-full cursor-pointer items-center justify-between border border-[#D97850]/45 bg-[#26151D]/70 px-3 py-2.5 text-left transition-colors hover:border-[#D97850] hover:bg-[#26151D]"
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-[9px] tracking-[0.2em] text-[#D97850]">
                      00 · CORE ORIGIN
                    </div>
                    <div className="font-sans text-xs font-medium text-[#E7E3D8]">
                      About AEGIS Club (DSCE)
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-[#E7E3D8]/65">
                      Club mission, stats &amp; all connected branches
                    </div>
                  </div>
                  <span className="shrink-0 text-[9px] tracking-widest text-[#D97850]">
                    OPEN →
                  </span>
                </button>
              )}

              {filteredGroups.length === 0 && !aboutMatches ? (
                <div className="px-3 py-6 text-center text-xs text-[#E7E3D8]/55">
                  No club sections matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredGroups.map((group) => (
                    <div key={group.label}>
                      <div className="mb-1 px-1.5 text-[9px] tracking-[0.2em] text-[#D97850]/85 uppercase">
                        {group.label}
                      </div>
                      <div className="border border-[#E7E3D8]/12 bg-[#171218]/65">
                        {group.items.map((panel) => (
                          <button
                            key={panel.id}
                            type="button"
                            onMouseEnter={() => onHighlightPanel?.(panel.id)}
                            onMouseLeave={() => onHighlightPanel?.(null)}
                            onClick={() => {
                              setDirectoryOpen(false);
                              onSelectPanel(panel);
                            }}
                            className="flex w-full cursor-pointer items-center justify-between border-b border-[#E7E3D8]/10 px-2.5 py-2 text-left transition-colors last:border-b-0 hover:bg-[#164A35]/40"
                          >
                            <div className="min-w-0 pr-2">
                              <div className="flex items-center gap-1.5 text-[9px] tracking-[0.16em] text-[#D97850]">
                                <span>{panel.code}</span>
                              </div>
                              <div className="truncate font-sans text-xs font-medium text-[#E7E3D8]">
                                {panel.title}
                              </div>
                              <div className="truncate text-[10px] text-[#E7E3D8]/60">
                                {panel.shortDescription}
                              </div>
                            </div>
                            {panel.destinationType === 'external' ? (
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D97850]" />
                            ) : (
                              <span className="shrink-0 text-[10px] text-[#D97850]/80">›</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
