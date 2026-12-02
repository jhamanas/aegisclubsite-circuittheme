import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CANVAS_VIEWBOX,
  CIRCUIT_PATHS,
  FLOATING_DOTS,
  VISUAL_PANELS,
  type VisualPanelConfig,
} from '../data/circuitConfig';
import { isCanvasUnfurled, markCanvasUnfurled } from '../utils/unfurlState';
import { CentralChip } from './CentralChip';
import { CircuitPath } from './CircuitPath';
import { DecorativeElement } from './DecorativeElement';
import { FloatingDot } from './FloatingDot';
import { HandArtwork } from './HandArtwork';
import { MobileCircuitView } from './MobileCircuitView';
import { NavigationOverlay } from './NavigationOverlay';
import { PaletteSwitcher } from './PaletteSwitcher';
import { VisualPanel } from './VisualPanel';

export function MainCanvas() {
  const navigate = useNavigate();
  const [skipIntro] = useState(() => isCanvasUnfurled());
  const [isUnfurled, setIsUnfurled] = useState(() => isCanvasUnfurled());
  const [isFlipping, setIsFlipping] = useState(false);
  const [hoveredPanelId, setHoveredPanelId] = useState<string | null>(null);
  const [selectedPanelId, setSelectedPanelId] = useState<string | null>(null);
  const [chipHovered, setChipHovered] = useState(false);
  const [fitViewport, setFitViewport] = useState(false);

  const activePanelId = selectedPanelId ?? hoveredPanelId;

  const activePanel = useMemo(
    () => VISUAL_PANELS.find((p) => p.id === activePanelId) ?? null,
    [activePanelId]
  );

  const activePathIdSet = useMemo(() => {
    if (chipHovered) {
      return new Set(CIRCUIT_PATHS.map((p) => p.id));
    }
    if (!activePanel) return new Set<string>();
    return new Set(activePanel.associatedPathIds);
  }, [activePanel, chipHovered]);

  const handleSelectPanel = useCallback(
    (panel: VisualPanelConfig) => {
      setSelectedPanelId(panel.id);

      window.setTimeout(() => {
        if (panel.destinationType === 'external') {
          window.open(panel.destinationUrl, '_blank', 'noopener,noreferrer');
          setSelectedPanelId(null);
        } else {
          navigate(panel.destinationUrl);
        }
      }, 260);
    },
    [navigate]
  );

  const handleSelectChip = useCallback(() => {
    if (!isUnfurled) {
      if (isFlipping) return;
      setIsFlipping(true);
      markCanvasUnfurled();

      window.setTimeout(() => {
        setIsUnfurled(true);
      }, 360);

      window.setTimeout(() => {
        setIsFlipping(false);
      }, 780);
      return;
    }

    setChipHovered(true);
    window.setTimeout(() => {
      navigate('/node/core-processor');
    }, 220);
  }, [isFlipping, isUnfurled, navigate]);

  return (
    <main className="poster-atmosphere relative min-h-screen w-full overflow-x-hidden">
      {/* Global analog texture layers */}
      <div className="paper-stipple-layer fixed inset-0 z-30" />
      <div className="film-grain-layer fixed inset-0 z-30" />
      <div className="poster-vignette fixed inset-0 z-30" />

      {/* Subtle ambient peripheral dots for wide desktop viewports (only after unfurl) */}
      {isUnfurled && (
        <div
          className="pointer-events-none fixed inset-0 hidden overflow-hidden lg:block"
          aria-hidden="true"
        >
          <span className="absolute top-[16%] left-[5%] h-2 w-2 rounded-full bg-copper/35" />
          <span className="absolute top-[42%] right-[4%] h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="absolute bottom-[18%] left-[4%] h-1.5 w-1.5 rounded-full bg-ink/25" />
        </div>
      )}

      {/* DESKTOP / TABLET: Reference Poster Stage */}
      <div
        className={`relative z-10 hidden w-full justify-center md:flex ${
          !isUnfurled
            ? 'h-screen items-start overflow-hidden'
            : fitViewport
              ? 'min-h-screen items-center pt-12 pb-16'
              : 'min-h-screen items-center pb-16'
        }`}
      >
        <div
          className={`relative mx-auto transition-all duration-500 ${
            isUnfurled && fitViewport
              ? 'aspect-[1000/1360] h-[calc(100vh-116px)] w-auto'
              : 'aspect-[1000/1360] w-[min(94vw,980px)]'
          }`}
        >
          {/* SVG Layer: Floating Dots, Decorative Vectors, and Copper Circuit Pathways */}
          {isUnfurled && (
            <svg
              viewBox={`0 0 ${CANVAS_VIEWBOX.width} ${CANVAS_VIEWBOX.height}`}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <g>
                {FLOATING_DOTS.map((dot, idx) => (
                  <FloatingDot key={dot.id} dot={dot} index={idx} />
                ))}
              </g>

              <g>
                {CIRCUIT_PATHS.map((path) => {
                  const isHighlighted = activePathIdSet.has(path.id);
                  const isDimmed =
                    (activePanelId !== null || chipHovered) && !isHighlighted;
                  const isClickedFlash =
                    selectedPanelId !== null &&
                    (VISUAL_PANELS.find((p) => p.id === selectedPanelId)?.associatedPathIds.includes(
                      path.id
                    ) ??
                      false);

                  return (
                    <CircuitPath
                      key={path.id}
                      path={path}
                      isHighlighted={isHighlighted}
                      isDimmed={isDimmed}
                      isClickedFlash={isClickedFlash}
                      skipIntro={skipIntro}
                    />
                  );
                })}
              </g>

              <DecorativeElement />
            </svg>
          )}

          {/* Risograph Human Hand holding/flipping the top edge of the chip */}
          <HandArtwork
            chipActive={chipHovered || activePanelId !== null}
            isFlipping={isFlipping}
            skipIntro={skipIntro}
          />

          {/* Central Microchip Anchor (Sealed Front -> 3D Flip -> Unfurled Die) */}
          <CentralChip
            isUnfurled={isUnfurled}
            isFlipping={isFlipping}
            isHovered={chipHovered}
            hasActivePanel={activePanelId !== null}
            skipIntro={skipIntro}
            onHoverChange={setChipHovered}
            onClick={handleSelectChip}
          />

          {/* Asymmetrical Connected Visual Panels (unfurled after first chip click) */}
          {isUnfurled &&
            VISUAL_PANELS.map((panel, index) => {
              const isHovered = hoveredPanelId === panel.id;
              const isSelected = selectedPanelId === panel.id;
              const isConnectedToHovered =
                activePanel !== null &&
                activePanel.id !== panel.id &&
                panel.associatedPathIds.some((pid) => activePathIdSet.has(pid));

              return (
                <VisualPanel
                  key={panel.id}
                  panel={panel}
                  index={index}
                  isHovered={isHovered}
                  isConnectedToHovered={isConnectedToHovered}
                  isSelected={isSelected}
                  skipIntro={skipIntro}
                  onHover={setHoveredPanelId}
                  onSelect={handleSelectPanel}
                />
              );
            })}
        </div>
      </div>

      {/* MOBILE: Adapted Vertical Circuit Flow */}
      <MobileCircuitView
        isUnfurled={isUnfurled}
        isFlipping={isFlipping}
        selectedPanelId={selectedPanelId}
        skipIntro={skipIntro}
        onSelectPanel={handleSelectPanel}
        onSelectChip={handleSelectChip}
      />

      {/* Navigation HUD & Palette Switcher appear smoothly once the chip flips open */}
      {isUnfurled && (
        <>
          <NavigationOverlay
            activePanel={activePanel}
            chipHovered={chipHovered}
            fitViewport={fitViewport}
            onToggleFitViewport={() => setFitViewport((v) => !v)}
            onHighlightPanel={setHoveredPanelId}
            onSelectPanel={handleSelectPanel}
            onSelectChip={handleSelectChip}
          />
          <PaletteSwitcher />
        </>
      )}
    </main>
  );
}
