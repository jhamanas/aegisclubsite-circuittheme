import { AnimatePresence, motion } from 'framer-motion';
import { Check, Palette, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  applyPalette,
  DEFAULT_PALETTE_ID,
  getPaletteById,
  loadSavedPaletteId,
  SITE_PALETTES,
} from '../data/palettes';

/**
 * Temporary floating color palette switcher allowing visitors to preview the
 * website across multiple curated color combinations.
 */
export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(() => loadSavedPaletteId());

  const activePalette = getPaletteById(activeId);

  useEffect(() => {
    applyPalette(activePalette);
  }, [activePalette]);

  const selectPalette = (id: string) => {
    setActiveId(id);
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
            className="mb-2 w-[min(90vw,285px)] border border-copper/60 bg-obsidian/96 p-2.5 shadow-[0_18px_46px_rgba(0,0,0,0.82)] backdrop-blur-md"
          >
            <div className="mb-2 flex items-center justify-between border-b border-copper/25 pb-2">
              <div>
                <div className="text-[9px] tracking-[0.2em] text-copper uppercase">
                  Preview Palettes
                </div>
                <div className="text-[10px] text-ink/70">
                  Switch full site theme live
                </div>
              </div>
              <div className="flex items-center gap-1">
                {activeId !== DEFAULT_PALETTE_ID && (
                  <button
                    type="button"
                    onClick={() => selectPalette(DEFAULT_PALETTE_ID)}
                    title="Reset to Emerald & Copper default"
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

            <div className="space-y-1.5">
              {SITE_PALETTES.map((palette) => {
                const isSelected = palette.id === activeId;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => selectPalette(palette.id)}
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
                            className="h-3.5 w-3.5 rounded-full border border-black/50"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-sans text-xs font-medium">
                          {palette.name}
                        </div>
                        <div className="truncate text-[9px] text-ink/60">
                          {palette.mood}
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-copper" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Palette Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Choose color palette preview"
        className="flex cursor-pointer items-center gap-2 border border-copper/55 bg-obsidian/92 px-2.5 py-1.5 text-[9.5px] tracking-[0.14em] text-ink uppercase shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors hover:border-copper hover:bg-plum"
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
        <span className="hidden sm:inline">{activePalette.name}</span>
      </button>
    </div>
  );
}
