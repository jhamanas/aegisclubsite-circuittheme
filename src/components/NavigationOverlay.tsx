import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Maximize2, Minimize2, X } from 'lucide-react';
import { useState } from 'react';
import { VISUAL_PANELS, type VisualPanelConfig } from '../data/circuitConfig';

interface NavigationOverlayProps {
  activePanel: VisualPanelConfig | null;
  chipHovered: boolean;
  fitViewport?: boolean;
  onToggleFitViewport?: () => void;
  onHighlightPanel?: (id: string | null) => void;
  onSelectPanel: (panel: VisualPanelConfig) => void;
  onSelectChip: () => void;
}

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

  return (
    <>
      {/* Top-right unobtrusive technical controls & bus telemetry (scrolls with mobile top corner, fixed on desktop) */}
      <div className="absolute top-3 right-3 z-40 flex flex-col items-end gap-1.5 md:fixed">
        <div className="flex items-center gap-1.5">
          {onToggleFitViewport && (
            <button
              type="button"
              onClick={onToggleFitViewport}
              title={fitViewport ? 'Switch to full poster scale' : 'Fit entire poster to viewport'}
              className="hidden cursor-pointer items-center gap-1.5 border border-[#E7E3D8]/25 bg-[#171218]/85 px-2.5 py-1.5 text-[10px] tracking-[0.18em] text-[#E7E3D8]/85 uppercase backdrop-blur-md transition-colors hover:border-[#D97850]/70 hover:text-[#E7E3D8] md:flex"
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
            className="flex cursor-pointer items-center gap-2 border border-[#D97850]/45 bg-[#171218]/85 px-2.5 py-1.5 text-[10px] tracking-[0.18em] text-[#E7E3D8] uppercase backdrop-blur-md transition-colors hover:border-[#D97850] hover:text-[#D97850]"
          >
            <Compass className="h-3.5 w-3.5 text-[#D97850]" />
            <span>Index // {VISUAL_PANELS.length}</span>
          </button>
        </div>

        {/* Live bus telemetry whisper */}
        <div className="pointer-events-none hidden items-center gap-2 border border-[#E7E3D8]/15 bg-[#171218]/78 px-2.5 py-1 text-[9px] tracking-[0.18em] text-[#E7E3D8]/75 uppercase backdrop-blur-md sm:flex">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              activePanel || chipHovered ? 'bg-[#D97850] shadow-[0_0_8px_#D97850]' : 'bg-[#3CA368]'
            }`}
          />
          <span>
            {activePanel
              ? `${activePanel.code} — ${activePanel.title}`
              : chipHovered
                ? 'AEGIS CORE // ABOUT US'
                : 'AEGIS DSCE // SELECT SECTION'}
          </span>
        </div>
      </div>

      {/* Collapsible Archival Circuit Index Drawer */}
      <AnimatePresence>
        {directoryOpen && (
          <motion.aside
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-14 right-3 z-50 flex max-h-[76vh] w-[min(90vw,330px)] flex-col border border-[#D97850]/55 bg-[#171218]/95 shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-[#D97850]/30 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#D97850] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>Club Sections</span>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close circuit index"
                className="cursor-pointer p-1 text-[#E7E3D8]/65 hover:text-[#E7E3D8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="overflow-y-auto p-2">
              <button
                type="button"
                onClick={() => {
                  setDirectoryOpen(false);
                  onSelectChip();
                }}
                className="mb-1.5 flex w-full cursor-pointer items-center justify-between border border-[#D97850]/35 bg-[#26151D]/60 px-2.5 py-2 text-left transition-colors hover:border-[#D97850] hover:bg-[#26151D]"
              >
                <div>
                  <div className="text-[9px] tracking-[0.2em] text-[#D97850]">AEGIS // 00-ABOUT</div>
                  <div className="font-sans text-xs font-medium text-[#E7E3D8]">
                    About AEGIS Club (DSCE)
                  </div>
                </div>
                <span className="text-[9px] tracking-widest text-[#E7E3D8]/55">ORIGIN</span>
              </button>

              {VISUAL_PANELS.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  onMouseEnter={() => onHighlightPanel?.(panel.id)}
                  onMouseLeave={() => onHighlightPanel?.(null)}
                  onClick={() => {
                    setDirectoryOpen(false);
                    onSelectPanel(panel);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between border-b border-[#E7E3D8]/10 px-2.5 py-2 text-left transition-colors last:border-b-0 hover:bg-[#164A35]/35"
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-[9px] tracking-[0.18em] text-[#D97850]/90">
                      {panel.code}
                    </div>
                    <div className="truncate font-sans text-xs text-[#E7E3D8]">
                      {panel.title}
                    </div>
                  </div>
                  {panel.destinationType === 'external' ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#D97850]" />
                  ) : (
                    <span className="shrink-0 text-[9px] tracking-widest text-[#E7E3D8]/45">
                      INT
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
