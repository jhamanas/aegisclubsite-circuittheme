import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Radio } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CIRCUIT_PATHS,
  VISUAL_PANELS,
  type VisualPanelConfig,
} from '../data/circuitConfig';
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

export function DestinationPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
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
        <div className="relative z-10 max-w-md border border-[#D97850]/45 bg-[#171218]/90 p-8">
          <div className="text-[10px] tracking-[0.25em] text-[#D97850] uppercase">
            SIGNAL LOST // 404
          </div>
          <h1 className="mt-2 font-sans text-2xl font-medium text-[#E7E3D8]">
            Unmapped Club Branch
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-[#E7E3D8]/70">
            No circuit trace terminates at this coordinate. Return to the main canvas to select a club section.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 border border-[#D97850] px-4 py-2 text-[11px] tracking-[0.2em] text-[#E7E3D8] uppercase transition-colors hover:bg-[#D97850] hover:text-[#171218]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Canvas
          </Link>
        </div>
      </div>
    );
  }

  const internalPanels = VISUAL_PANELS.filter((p) => p.destinationType === 'internal');
  const currentInternalIdx = panel
    ? internalPanels.findIndex((p) => p.id === panel.id)
    : -1;
  const prevPanel =
    currentInternalIdx > 0
      ? internalPanels[currentInternalIdx - 1]
      : internalPanels[internalPanels.length - 1];
  const nextPanel =
    currentInternalIdx >= 0 && currentInternalIdx < internalPanels.length - 1
      ? internalPanels[currentInternalIdx + 1]
      : internalPanels[0];

  const matchingPaths = isCore
    ? CIRCUIT_PATHS
    : CIRCUIT_PATHS.filter((cp) => panel?.associatedPathIds.includes(cp.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="poster-atmosphere relative min-h-screen w-full overflow-x-hidden pb-20"
    >
      <div className="paper-stipple-layer fixed inset-0 z-0" />
      <div className="film-grain-layer fixed inset-0 z-0" />
      <div className="poster-vignette fixed inset-0 z-0" />

      {/* Top archival trace return bar */}
      <header className="relative z-20 mx-auto flex max-w-5xl items-center justify-between border-b border-[#D97850]/25 px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="group inline-flex cursor-pointer items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#E7E3D8] uppercase transition-colors hover:text-[#D97850]"
        >
          <ArrowLeft className="h-4 w-4 text-[#D97850] transition-transform group-hover:-translate-x-1" />
          <span>Circuit Matrix</span>
        </button>

        <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#E7E3D8]/65 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D97850]" />
          <span>{isCore ? 'CLUB // 00-ABOUT' : panel?.code}</span>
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
            stroke="#D97850"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
          <rect x="12.5" y="136" width="7" height="7" fill="#171218" stroke="#D97850" strokeWidth="1" />
          <rect x="24.5" y="320" width="7" height="7" fill="#171218" stroke="#E7E3D8" strokeWidth="1" />
          <circle r="2.2" fill="#E7E3D8">
            <animateMotion
              dur="4.8s"
              repeatCount="indefinite"
              path="M 16 0 L 16 140 Q 16 168 28 182 L 28 420 Q 28 446 16 462 L 16 600"
            />
          </circle>
        </svg>

        {isCore ? (
          <AboutClubView />
        ) : (
          panel && (
            <div className="grid grid-cols-1 gap-10 sm:pl-6 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Panel Artwork Plate + Live Trace Preview */}
              <div className="relative lg:col-span-5">
                <svg
                  viewBox="0 0 48 24"
                  className="pointer-events-none absolute top-10 -left-8 hidden h-6 w-8 sm:block"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M 0 12 L 48 12" stroke="#D97850" strokeWidth="1.5" />
                  <circle cx="44" cy="12" r="2.5" fill="#E7E3D8" />
                </svg>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="border border-[#D97850]/45 bg-[#171218]/85 p-3 shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
                >
                  <div
                    className="w-full overflow-hidden border border-[#E7E3D8]/20"
                    style={{
                      aspectRatio: `${panel.width} / ${panel.height}`,
                      maxHeight: '420px',
                    }}
                  >
                    <PanelArtwork panel={panel} isHovered={true} />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#E7E3D8]/12 pt-2.5 text-[10px] tracking-[0.18em] text-[#E7E3D8]/65 uppercase">
                    <span>{panel.decorativeMeta?.coordinates ?? 'CLUB-NODE'}</span>
                    <span className="text-[#D97850]">{panel.category}</span>
                  </div>
                </motion.div>

                {/* Mini schematic showing trace connection back to Club Core */}
                <div className="mt-6 border border-[#E7E3D8]/15 bg-[#171218]/75 p-4">
                  <div className="mb-2 flex items-center justify-between text-[9px] tracking-[0.2em] text-[#D97850] uppercase">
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
                      fill="#26151D"
                      stroke="#D97850"
                      strokeWidth="1.5"
                    />
                    <rect x="27" y="37" width="16" height="16" stroke="#D97850" strokeWidth="1" />
                    <motion.path
                      d="M 56 45 L 122 45 Q 148 45 168 62 L 194 62 Q 214 62 232 45 L 266 45"
                      stroke="#D97850"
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
                      fill="#171218"
                      stroke="#E7E3D8"
                      strokeWidth="1"
                    />
                    <circle r="3" fill="#E7E3D8">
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
                      stroke="#E7E3D8"
                      strokeWidth="1.2"
                    />
                    <text x="35" y="80" fill="#E7E3D8" fontSize="8" textAnchor="middle" opacity="0.6">
                      ABOUT
                    </text>
                    <text x="287" y="80" fill="#D97850" fontSize="8" textAnchor="middle">
                      SECTION
                    </text>
                  </svg>
                </div>
              </div>

              {/* Right Column: Section Header & Tailored Club Content */}
              <div className="lg:col-span-7">
                <div className="text-[10px] tracking-[0.25em] text-[#D97850] uppercase">
                  {panel.pageContent?.sector ?? panel.category}
                </div>
                <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-[#E7E3D8] sm:text-4xl">
                  {panel.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#E7E3D8]/85 sm:text-base">
                  {panel.pageContent?.lead ?? panel.shortDescription}
                </p>

                {/* Quick metadata strip */}
                {panel.pageContent && (
                  <div className="mt-6 grid grid-cols-3 border border-[#D97850]/35 bg-[#171218]/75">
                    <div className="border-r border-[#D97850]/25 p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-[#E7E3D8]/55 uppercase">
                        Scale
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#D97850]">
                        {panel.pageContent.signalFreq}
                      </div>
                    </div>
                    <div className="border-r border-[#D97850]/25 p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-[#E7E3D8]/55 uppercase">
                        Cadence
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#E7E3D8]">
                        {panel.pageContent.latency}
                      </div>
                    </div>
                    <div className="p-3.5">
                      <div className="text-[9px] tracking-[0.2em] text-[#E7E3D8]/55 uppercase">
                        Links
                      </div>
                      <div className="mt-1 truncate text-xs font-medium text-[#E7E3D8]/85">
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
                        className="border-l-2 border-[#D97850]/70 bg-[#171218]/60 py-3 pr-4 pl-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="font-sans text-base font-medium text-[#E7E3D8]">
                            {sec.heading}
                          </h2>
                          <span className="border border-[#D97850]/40 px-2 py-0.5 text-[9px] tracking-[0.2em] text-[#D97850]">
                            {sec.metric}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#E7E3D8]/75 sm:text-sm">
                          {sec.body}
                        </p>
                      </section>
                    ))}
                  </div>
                )}

                {/* Club Notes */}
                {panel.pageContent?.archiveNotes && (
                  <div className="mt-8 border border-[#E7E3D8]/15 bg-[#0C3024]/35 p-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#E7E3D8]/70 uppercase">
                      <Radio className="h-3.5 w-3.5 text-[#D97850]" />
                      <span>Club Notes</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#E7E3D8]/75">
                      {panel.pageContent.archiveNotes.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D97850]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prev / Next Section Navigation */}
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D97850]/25 pt-6">
                  <Link
                    to={prevPanel.destinationUrl}
                    className="group inline-flex items-center gap-2 text-xs text-[#E7E3D8]/75 transition-colors hover:text-[#D97850]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    <span>{prevPanel.title}</span>
                  </Link>
                  <Link
                    to={nextPanel.destinationUrl}
                    className="group inline-flex items-center gap-2 text-xs text-[#E7E3D8]/75 transition-colors hover:text-[#D97850]"
                  >
                    <span>{nextPanel.title}</span>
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
