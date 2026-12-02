import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUp, Radio } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CIRCUIT_PATHS,
  VISUAL_PANELS,
  type VisualPanelConfig,
} from '../data/circuitConfig';
import { AegisBrandBadge } from './AegisBrandBadge';
import {
  AboutClubView,
  AchievementsSectionView,
  ContactSectionView,
  EventsSectionView,
  FacultySectionView,
  GallerySectionView,
  GlitchcraftSectionView,
  LocationSectionView,
  MembersSectionView,
  SandboxSectionView,
} from './ClubSectionViews';
import { PanelArtwork } from './PanelArtwork';
import { SubBranchConduit } from './SubBranchConduit';
import { markCanvasUnfurled } from '../utils/unfurlState';

export function DestinationPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    markCanvasUnfurled();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  const isCore = slug === 'core-processor';
  const panelIndex = VISUAL_PANELS.findIndex((p) => p.slug === slug);
  const panel: VisualPanelConfig | undefined =
    panelIndex >= 0 ? VISUAL_PANELS[panelIndex] : undefined;

  if (!isCore && !panel) {
    return (
      <div className="poster-atmosphere relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="paper-stipple-layer fixed inset-0" />
        <div className="film-grain-layer fixed inset-0" />
        <div className="relative z-10 max-w-md border border-copper/45 bg-obsidian/90 p-8">
          <div className="text-[10px] tracking-[0.25em] text-copper uppercase">
            SIGNAL LOST // 404
          </div>
          <h1 className="mt-2 font-sans text-2xl font-medium text-ink">
            Unmapped Club Branch
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-ink/70">
            No circuit trace terminates at this coordinate. Return to the main canvas to select a club section.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 border border-copper px-4 py-2 text-[11px] tracking-[0.2em] text-ink uppercase transition-colors hover:bg-copper hover:text-obsidian"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Canvas
          </Link>
        </div>
      </div>
    );
  }

  const internalRoutes = [
    { title: 'About AEGIS Club', destinationUrl: '/node/core-processor', code: '00-ABOUT' },
    ...VISUAL_PANELS.filter((p) => p.destinationType === 'internal').map((p) => ({
      title: p.title,
      destinationUrl: p.destinationUrl,
      code: p.code.replace('AEGIS // ', ''),
    })),
  ];
  const currentRouteIdx = isCore
    ? 0
    : internalRoutes.findIndex((r) => r.destinationUrl === `/node/${slug}`);
  const prevTarget =
    currentRouteIdx > 0
      ? internalRoutes[currentRouteIdx - 1]
      : internalRoutes[internalRoutes.length - 1];
  const nextTarget =
    currentRouteIdx >= 0 && currentRouteIdx < internalRoutes.length - 1
      ? internalRoutes[currentRouteIdx + 1]
      : internalRoutes[0];

  const matchingPaths = isCore
    ? CIRCUIT_PATHS
    : CIRCUIT_PATHS.filter((cp) => panel?.associatedPathIds.includes(cp.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="poster-atmosphere relative min-h-screen w-full overflow-x-clip pb-20"
    >
      <div className="paper-stipple-layer fixed inset-0 z-0" />
      <div className="film-grain-layer fixed inset-0 z-0" />
      <div className="poster-vignette fixed inset-0 z-0" />

      {/* Sticky Top Navigation Header — always accessible while scrolling */}
      <header className="sticky top-0 z-40 border-b border-copper/30 bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <AegisBrandBadge compact linkHome />
            <button
              type="button"
              onClick={() => navigate('/')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-copper/45 bg-obsidian/75 px-2.5 py-1.5 text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-copper hover:bg-plum hover:text-copper"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-copper transition-transform group-hover:-translate-x-0.5" />
              <span>Circuit Map</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase">
            <Link
              to={prevTarget.destinationUrl}
              title={`Previous: ${prevTarget.title}`}
              className="inline-flex items-center gap-1 border border-ink/20 bg-obsidian/75 px-2 py-1.5 text-ink/80 transition-colors hover:border-copper hover:text-copper"
            >
              <ArrowLeft className="h-3 w-3" />
              <span className="hidden md:inline">Prev</span>
            </Link>
            <div className="hidden items-center gap-2 border border-copper/35 bg-obsidian/85 px-2.5 py-1.5 text-ink/90 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="max-w-[160px] truncate">
                {isCore ? '00 · About AEGIS' : panel?.title}
              </span>
            </div>
            <Link
              to={nextTarget.destinationUrl}
              title={`Next: ${nextTarget.title}`}
              className="inline-flex items-center gap-1 border border-ink/20 bg-obsidian/75 px-2 py-1.5 text-ink/80 transition-colors hover:border-copper hover:text-copper"
            >
              <span className="hidden md:inline">Next</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      {/* Incoming Copper String Conduit + Sub-Branch Node Switcher */}
      <SubBranchConduit
        activeSlug={slug ?? ''}
        activePanel={panel}
        isCore={isCore}
      />

      <main className="relative z-20 mx-auto max-w-5xl px-5 pt-4 sm:px-8 sm:pt-6">
        {/* Vertical copper string spine connecting the incoming branch down alongside the content */}
        <svg
          viewBox="0 0 40 600"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-2 hidden h-full w-6 opacity-75 sm:left-4 sm:block"
          aria-hidden="true"
        >
          <motion.path
            d="M 16 0 L 16 140 Q 16 168 28 182 L 28 420 Q 28 446 16 462 L 16 600"
            fill="none"
            stroke="var(--palette-accent)"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
          <rect x="12.5" y="136" width="7" height="7" fill="var(--palette-surface)" stroke="var(--palette-accent)" strokeWidth="1" />
          <rect x="24.5" y="320" width="7" height="7" fill="var(--palette-surface)" stroke="var(--palette-ink)" strokeWidth="1" />
          <circle r="2.2" fill="var(--palette-ink)">
            <animateMotion
              dur="4.8s"
              repeatCount="indefinite"
              path="M 16 0 L 16 140 Q 16 168 28 182 L 28 420 Q 28 446 16 462 L 16 600"
            />
          </circle>
        </svg>

        {isCore ? (
          <div>
            <AboutClubView />
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-copper/25 pt-6 sm:pl-6">
              <Link
                to={prevTarget.destinationUrl}
                className="group inline-flex items-center gap-2 border border-ink/20 bg-obsidian/75 px-3 py-2 text-xs text-ink/85 transition-colors hover:border-copper hover:text-copper"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                <span>{prevTarget.title}</span>
              </Link>
              <Link
                to="/"
                className="text-[10px] tracking-[0.18em] text-ink/65 uppercase hover:text-copper"
              >
                Back to Circuit Map
              </Link>
              <Link
                to={nextTarget.destinationUrl}
                className="group inline-flex items-center gap-2 border border-copper/50 bg-plum/80 px-3 py-2 text-xs text-ink transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
              >
                <span>{nextTarget.title}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        ) : (
          panel && (
            <div className="grid grid-cols-1 gap-10 sm:pl-6 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Sticky Panel Plate + Trace Preview + Quick Actions */}
              <div className="relative lg:sticky lg:top-20 lg:col-span-5 lg:self-start">
                <svg
                  viewBox="0 0 48 24"
                  className="pointer-events-none absolute top-10 -left-8 hidden h-6 w-8 sm:block"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M 0 12 L 48 12" stroke="var(--palette-accent)" strokeWidth="1.5" />
                  <circle cx="44" cy="12" r="2.5" fill="var(--palette-ink)" />
                </svg>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="border border-copper/45 bg-obsidian/85 p-3 shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
                >
                  <div
                    className="w-full overflow-hidden border border-ink/20"
                    style={{
                      aspectRatio: `${panel.width} / ${panel.height}`,
                      maxHeight: '420px',
                    }}
                  >
                    <PanelArtwork panel={panel} isHovered={true} />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-ink/12 pt-2.5 text-[10px] tracking-[0.18em] text-ink/65 uppercase">
                    <span>{panel.decorativeMeta?.coordinates ?? 'CLUB-NODE'}</span>
                    <span className="text-copper">{panel.category}</span>
                  </div>
                </motion.div>

                {/* Mini schematic showing trace connection back to Club Core */}
                <div className="mt-6 border border-ink/15 bg-obsidian/75 p-4">
                  <div className="mb-2 flex items-center justify-between text-[9px] tracking-[0.2em] text-copper uppercase">
                    <span>Sub-Branch Trace Topology</span>
                    <span>{matchingPaths.length} Active Path(s)</span>
                  </div>
                  <svg viewBox="0 0 320 90" className="h-24 w-full" fill="none">
                    <rect
                      x="14"
                      y="24"
                      width="42"
                      height="42"
                      rx="4"
                      fill="var(--palette-surface-alt)"
                      stroke="var(--palette-accent)"
                      strokeWidth="1.5"
                    />
                    <rect x="27" y="37" width="16" height="16" stroke="var(--palette-accent)" strokeWidth="1" />
                    <motion.path
                      d="M 56 45 L 122 45 Q 148 45 168 62 L 194 62 Q 214 62 232 45 L 266 45"
                      stroke="var(--palette-accent)"
                      strokeWidth="1.8"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                    />
                    <rect
                      x="154"
                      y="52"
                      width="7"
                      height="7"
                      fill="var(--palette-surface)"
                      stroke="var(--palette-ink)"
                      strokeWidth="1"
                    />
                    <circle r="3" fill="var(--palette-ink)">
                      <animateMotion
                        dur="2.8s"
                        repeatCount="indefinite"
                        path="M 56 45 L 122 45 Q 148 45 168 62 L 194 62 Q 214 62 232 45 L 266 45"
                      />
                    </circle>
                    <rect
                      x="266"
                      y="24"
                      width="42"
                      height="42"
                      fill="#1D1819"
                      stroke="var(--palette-ink)"
                      strokeWidth="1.2"
                    />
                    <text x="35" y="80" fill="var(--palette-ink)" fontSize="8" textAnchor="middle" opacity="0.6">
                      ABOUT
                    </text>
                    <text x="287" y="80" fill="var(--palette-accent)" fontSize="8" textAnchor="middle">
                      SECTION
                    </text>
                  </svg>
                </div>

                {/* Sticky Quick Controls inside Left Column */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex cursor-pointer items-center gap-1.5 border border-ink/20 bg-obsidian/75 px-3 py-1.5 text-[10px] tracking-[0.16em] text-ink/80 uppercase transition-colors hover:border-copper hover:text-copper"
                  >
                    <ArrowUp className="h-3 w-3 text-copper" />
                    <span>Top</span>
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 border border-copper/45 bg-plum/70 px-3 py-1.5 text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:bg-copper hover:text-obsidian"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>Full Circuit Map</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Section Header & Tailored Club Content */}
              <div className="lg:col-span-7">
                <div className="text-[10px] tracking-[0.25em] text-copper uppercase">
                  {panel.pageContent?.sector ?? panel.category}
                </div>
                <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {panel.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {panel.pageContent?.lead ?? panel.shortDescription}
                </p>

                {/* Quick metadata strip */}
                {panel.pageContent && (
                  <div className="mt-6 grid grid-cols-3 border border-copper/35 bg-obsidian/75">
                    <div className="border-r border-copper/25 p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-ink/55 uppercase">
                        Scale
                      </div>
                      <div className="mt-1 text-sm font-medium text-copper">
                        {panel.pageContent.signalFreq}
                      </div>
                    </div>
                    <div className="border-r border-copper/25 p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-ink/55 uppercase">
                        Cadence
                      </div>
                      <div className="mt-1 text-sm font-medium text-ink">
                        {panel.pageContent.latency}
                      </div>
                    </div>
                    <div className="p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-ink/55 uppercase">
                        Links
                      </div>
                      <div className="mt-1 truncate text-xs font-medium text-ink/85">
                        {panel.associatedPathIds.length} Connected
                      </div>
                    </div>
                  </div>
                )}

                {/* Dedicated Interactive Club Section Body */}
                {panel.sectionKind === 'members' && <MembersSectionView />}
                {panel.sectionKind === 'events' && <EventsSectionView />}
                {panel.sectionKind === 'achievements' && <AchievementsSectionView />}
                {panel.sectionKind === 'gallery' && <GallerySectionView />}
                {panel.sectionKind === 'location' && <LocationSectionView />}
                {panel.sectionKind === 'contact' && <ContactSectionView />}
                {panel.sectionKind === 'sandbox' && <SandboxSectionView />}
                {panel.sectionKind === 'glitchcraft' && <GlitchcraftSectionView />}
                {panel.sectionKind === 'faculty' && <FacultySectionView />}

                {/* Standard section blocks (also shown below if provided) */}
                {panel.pageContent?.sections && panel.pageContent.sections.length > 0 && (
                  <div className="mt-8 space-y-5">
                    {panel.pageContent.sections.map((sec) => (
                      <section
                        key={sec.heading}
                        className="border-l-2 border-copper/70 bg-obsidian/60 py-3 pr-4 pl-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="font-sans text-base font-medium text-ink">
                            {sec.heading}
                          </h2>
                          <span className="border border-copper/40 px-2 py-0.5 text-[9px] tracking-[0.2em] text-copper">
                            {sec.metric}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-sm">
                          {sec.body}
                        </p>
                      </section>
                    ))}
                  </div>
                )}

                {/* Club Notes */}
                {panel.pageContent?.archiveNotes && (
                  <div className="mt-8 border border-ink/15 bg-emerald-deep/35 p-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-ink/70 uppercase">
                      <Radio className="h-3.5 w-3.5 text-copper" />
                      <span>Club Notes</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-ink/75">
                      {panel.pageContent.archiveNotes.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-copper" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prev / Next Section Navigation */}
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-copper/25 pt-6">
                  <Link
                    to={prevTarget.destinationUrl}
                    className="group inline-flex items-center gap-2 border border-ink/20 bg-obsidian/75 px-3 py-2 text-xs text-ink/85 transition-colors hover:border-copper hover:text-copper"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    <span>{prevTarget.title}</span>
                  </Link>
                  <Link
                    to="/"
                    className="text-[10px] tracking-[0.18em] text-ink/65 uppercase hover:text-copper"
                  >
                    Circuit Map
                  </Link>
                  <Link
                    to={nextTarget.destinationUrl}
                    className="group inline-flex items-center gap-2 border border-copper/50 bg-plum/80 px-3 py-2 text-xs text-ink transition-colors hover:border-copper hover:bg-copper hover:text-obsidian"
                  >
                    <span>{nextTarget.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          )
        )}
      </main>
    </motion.div>
  );
}
