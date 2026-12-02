import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, Palette, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  applyPalette,
  DEFAULT_PALETTE_ID,
  getPaletteById,
  loadSavedPaletteId,
  SITE_PALETTES,
  type SitePalette,
} from '../data/palettes';

/**
 * Temporary floating color palette switcher allowing visitors to preview and
 * cycle through curated multi-color combo sets and classic themes live.
 */
export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(() => loadSavedPaletteId());

  const activePalette = getPaletteById(activeId);
  const comboPalettes = SITE_PALETTES.filter((p) => p.group === 'combo');
  const classicPalettes = SITE_PALETTES.filter((p) => p.group === 'classic');

  useEffect(() => {
    applyPalette(activePalette);
  }, [activePalette]);

  const cycleNext = () => {
    const idx = SITE_PALETTES.findIndex((p) => p.id === activeId);
    const next = SITE_PALETTES[(idx + 1) % SITE_PALETTES.length];
    setActiveId(next.id);
  };

  const renderItem = (palette: SitePalette) => {
    const isSelected = palette.id === activeId;
    return (
      <button
        key={palette.id}
        type="button"
        onClick={() => setActiveId(palette.id)}
        className={`flex w-full cursor-pointer items-center justify-between border px-2.5 py-2 text-left transition-colors ${
          isSelected
            ? 'border-copper bg-plum/90 text-ink'
            : 'border-ink/15 bg-obsidian/70 text-ink/85 hover:border-copper/60 hover:bg-plum/45'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 -space-x-1">
            {palette.swatches.map((hex, i) => (
              <span
                key={i}
                className="h-3.5 w-3.5 rounded-full border border-black/55"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
          <div className="min-w-0">
            <div className="truncate font-sans text-xs font-medium">{palette.name}</div>
            <div className="truncate text-[9px] text-ink/60">{palette.mood}</div>
          </div>
        </div>
        {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-copper" />}
      </button>
    );
  };

  return (
    <div className="fixed bottom-3 left-3 z-50 md:bottom-14 lg:bottom-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 flex max-h-[68vh] w-[min(92vw,310px)] flex-col border border-copper/60 bg-obsidian/96 p-2.5 shadow-[0_18px_46px_rgba(0,0,0,0.82)] backdrop-blur-md"
          >
            <div className="mb-2 flex shrink-0 items-center justify-between border-b border-copper/25 pb-2">
              <div>
                <div className="text-[9px] tracking-[0.2em] text-copper uppercase">
                  Preview Combos ({SITE_PALETTES.length})
                </div>
                <div className="text-[10px] text-ink/70">
                  Bg · Corner · Primary · Secondary
                </div>
              </div>
              <div className="flex items-center gap-1">
                {activeId !== DEFAULT_PALETTE_ID && (
                  <button
                    type="button"
                    onClick={() => setActiveId(DEFAULT_PALETTE_ID)}
                    title="Reset to default palette"
                    className="cursor-pointer border border-ink/20 p-1 text-ink/70 transition-colors hover:border-copper hover:text-copper"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close palette switcher"
                  className="cursor-pointer p-1 text-ink/70 hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3 overflow-y-auto pr-0.5">
              <div>
                <div className="mb-1 px-0.5 text-[8.5px] tracking-[0.18em] text-copper uppercase">
                  Multi-Color Combos
                </div>
                <div className="space-y-1.5">{comboPalettes.map(renderItem)}</div>
              </div>

              <div>
                <div className="mb-1 px-0.5 text-[8.5px] tracking-[0.18em] text-copper uppercase">
                  Classic Monochrome Themes
                </div>
                <div className="space-y-1.5">{classicPalettes.map(renderItem)}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Toggle + 1-Click Next Combo Cycler */}
      <div className="flex items-center border border-copper/55 bg-obsidian/92 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Choose color combo preview"
          className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 text-[9.5px] tracking-[0.12em] text-ink uppercase transition-colors hover:bg-plum"
        >
          <Palette className="h-3.5 w-3.5 shrink-0 text-copper" />
          <span className="flex shrink-0 items-center gap-1">
            {activePalette.swatches.map((hex, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full border border-white/25"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
          <span className="hidden max-w-[138px] truncate lg:inline">
            {activePalette.name}
          </span>
        </button>

        <button
          type="button"
          onClick={cycleNext}
          title="Next color combo"
          aria-label="Cycle next color combo"
          className="cursor-pointer border-l border-copper/35 px-1.5 py-1.5 text-copper transition-colors hover:bg-plum hover:text-ink"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
