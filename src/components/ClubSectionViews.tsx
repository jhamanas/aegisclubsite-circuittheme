import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Gift,
  Globe,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Share2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AegisBrandBadge } from './AegisBrandBadge';
import {
  AEGIS_ABOUT,
  AEGIS_ACHIEVEMENTS,
  AEGIS_CONTACT,
  AEGIS_EVENTS,
  AEGIS_GALLERY_ALBUMS,
  AEGIS_GLITCHCRAFT_MISSIONS,
  AEGIS_LOCATION,
  AEGIS_MEMBERS,
  AEGIS_SANDBOX_WINNERS,
  type AegisMember,
} from '../data/aegisClubData';
import { VISUAL_PANELS } from '../data/circuitConfig';

/**
 * Shared Member Portrait Frame with large uncropped view and initials fallback.
 */
function MemberPortrait({ member }: { member: AegisMember }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = member.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  if (!member.imageUrl || imgFailed) {
    return (
      <div className="flex h-52 w-full items-center justify-center border-b border-copper/30 bg-obsidian text-2xl font-semibold tracking-widest text-copper">
        {initials}
      </div>
    );
  }

  return (
    <div className="flex h-52 w-full items-center justify-center overflow-hidden border-b border-copper/30 bg-obsidian p-1.5">
      <img
        src={member.imageUrl}
        alt={member.name}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

/**
 * Core Chip Destination (/node/core-processor): AEGIS About Us
 */
export function AboutClubView() {
  return (
    <div className="sm:pl-6">
      <div className="mb-4">
        <AegisBrandBadge subtitle="DAYANANDA SAGAR COLLEGE OF ENGINEERING" />
      </div>
      <div className="flex items-center gap-2.5 text-[10px] tracking-[0.24em] text-copper uppercase">
        <Cpu className="h-4 w-4" />
        <span>{AEGIS_ABOUT.badge}</span>
      </div>
      <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {AEGIS_ABOUT.title}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/90 sm:text-base">
        {AEGIS_ABOUT.lead}
      </p>

      {/* Mission Terminal Block (from aegisclub-staging About.tsx) */}
      <div className="mt-6 border border-copper/35 bg-obsidian/85 p-4 sm:p-5">
        <div className="text-[10px] tracking-[0.22em] text-copper uppercase">
          $ read mission.md // OUR MISSION
        </div>
        <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink/80 sm:text-sm">
          {AEGIS_ABOUT.missionParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* Key Club Stats */}
      <div className="mt-6 grid grid-cols-2 border border-copper/35 bg-obsidian/75 sm:grid-cols-4">
        {AEGIS_ABOUT.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`p-3.5 ${
              idx < AEGIS_ABOUT.stats.length - 1
                ? 'border-b border-copper/20 sm:border-r sm:border-b-0'
                : ''
            }`}
          >
            <div className="text-[9px] tracking-[0.2em] text-ink/55 uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-sans text-sm font-medium text-copper sm:text-base">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Pillars */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {AEGIS_ABOUT.pillars.map((pillar) => (
          <div
            key={pillar.heading}
            className="border-l-2 border-copper/70 bg-obsidian/65 p-4"
          >
            <span className="border border-copper/40 px-2 py-0.5 text-[9px] tracking-[0.2em] text-copper">
              {pillar.metric}
            </span>
            <h2 className="mt-2.5 font-sans text-base font-medium text-ink">
              {pillar.heading}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      {/* Connected Club Sections Directory */}
      <div className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.22em] text-copper uppercase">
          <span>Connected AEGIS Branches</span>
          <span className="text-ink/55">{AEGIS_ABOUT.founded}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VISUAL_PANELS.map((p) => (
            <Link
              key={p.id}
              to={p.destinationUrl}
              className="group border border-ink/20 bg-obsidian/80 p-4 transition-colors hover:border-copper"
            >
              <div className="flex items-center justify-between text-[9px] tracking-[0.2em] text-copper">
                <span>{p.code}</span>
                <span className="text-ink/50">{p.category}</span>
              </div>
              <div className="mt-1.5 font-sans text-sm font-medium text-ink group-hover:text-copper">
                {p.title}
              </div>
              <div className="mt-1 text-xs text-ink/65">{p.shortDescription}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Members Section (/node/members) with real Faculty, Founder Leads, Tech, Operations, Media, Cultural & Alumni
 */
export function MembersSectionView() {
  const filters = ['All', 'Faculty', 'Founder Leads', 'Tech', 'Operations', 'Media', 'Cultural'] as const;
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filterCounts = useMemo(() => {
    const counts: Record<(typeof filters)[number], number> = {
      All: AEGIS_MEMBERS.length,
      Faculty: AEGIS_MEMBERS.filter((m) => m.role === 'Faculty').length,
      'Founder Leads': AEGIS_MEMBERS.filter((m) => m.role === 'Founder Leads').length,
      Tech: AEGIS_MEMBERS.filter((m) => m.team === 'Tech').length,
      Operations: AEGIS_MEMBERS.filter((m) => m.team === 'Operations').length,
      Media: AEGIS_MEMBERS.filter((m) => m.team === 'Media').length,
      Cultural: AEGIS_MEMBERS.filter((m) => m.team === 'Cultural').length,
    };
    return counts;
  }, []);

  const visibleMembers = useMemo(() => {
    const base =
      activeFilter === 'All'
        ? AEGIS_MEMBERS
        : activeFilter === 'Faculty' || activeFilter === 'Founder Leads'
          ? AEGIS_MEMBERS.filter((m) => m.role === activeFilter)
          : AEGIS_MEMBERS.filter((m) => m.team === activeFilter);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.position.toLowerCase().includes(q) ||
        (m.team && m.team.toLowerCase().includes(q)) ||
        (m.year && m.year.toLowerCase().includes(q)) ||
        (m.bio && m.bio.toLowerCase().includes(q))
    );
  }, [activeFilter, searchQuery]);

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer border px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                activeFilter === filter
                  ? 'border-copper bg-plum text-ink'
                  : 'border-ink/20 bg-obsidian/70 text-ink/70 hover:border-copper/60'
              }`}
            >
              {filter} ({filterCounts[filter]})
            </button>
          ))}
        </div>

        <label className="relative flex w-full items-center sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-copper/80" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, role, squad..."
            className="w-full border border-ink/25 bg-obsidian/85 py-1.5 pr-7 pl-8 text-xs text-ink placeholder:text-ink/40 focus:border-copper focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear member search"
              className="absolute right-2 cursor-pointer text-ink/55 hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      <div className="text-[10px] tracking-[0.18em] text-ink/55 uppercase">
        Showing {visibleMembers.length} of {AEGIS_MEMBERS.length} AEGIS Members
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visibleMembers.map((member) => (
          <div
            key={`${member.id}-${member.name}`}
            className="group flex flex-col justify-between overflow-hidden border border-ink/20 bg-obsidian/82 transition-colors hover:border-copper/75"
          >
            <div>
              <MemberPortrait member={member} />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 text-[9px] tracking-[0.16em] text-copper uppercase">
                  <span className="inline-flex items-center gap-1 truncate">
                    <Users className="h-3 w-3 shrink-0" />
                    {member.team ?? member.role}
                  </span>
                  {member.year && (
                    <span className="shrink-0 text-ink/55">{member.year}</span>
                  )}
                </div>
                <div className="mt-1 font-sans text-base font-medium text-ink">
                  {member.name}
                </div>
                <div className="text-[11px] leading-snug text-copper-muted">
                  {member.position}
                </div>
                {member.bio && (
                  <p className="mt-2.5 text-xs leading-relaxed text-ink/75">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>

            {member.socialLinks && (
              <div className="mx-4 mb-4 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-2.5 text-[10px] text-ink/65">
                {member.socialLinks.linkedin && (
                  <a
                    href={member.socialLinks.linkedin.startsWith('http') ? member.socialLinks.linkedin : `https://${member.socialLinks.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-copper"
                  >
                    <Globe className="h-3 w-3" /> LinkedIn
                  </a>
                )}
                {member.socialLinks.github && (
                  <a
                    href={member.socialLinks.github.startsWith('http') ? member.socialLinks.github : `https://${member.socialLinks.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-copper"
                  >
                    <Code2 className="h-3 w-3" /> GitHub
                  </a>
                )}
                {member.socialLinks.email && (
                  <a
                    href={`mailto:${member.socialLinks.email}`}
                    className="inline-flex items-center gap-1 hover:text-copper"
                  >
                    <Mail className="h-3 w-3" /> Email
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Faculty Section (/node/faculty)
 */
export function FacultySectionView() {
  const faculty = AEGIS_MEMBERS.filter((m) => m.role === 'Faculty');

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {faculty.map((member) => (
        <div
          key={member.id}
          className="group overflow-hidden border border-ink/20 bg-obsidian/82 transition-colors hover:border-copper/75"
        >
          <MemberPortrait member={member} />
          <div className="p-4">
            <div className="text-[9px] tracking-[0.18em] text-copper uppercase">
              Dept. of CSE (Cyber Security)
            </div>
            <div className="mt-1 font-sans text-base font-medium text-ink">
              {member.name}
            </div>
            <div className="mt-0.5 text-xs text-ink/75">{member.position}</div>
            {member.socialLinks?.linkedin && (
              <a
                href={member.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-[10px] text-copper hover:underline"
              >
                <Globe className="h-3 w-3" /> LinkedIn Profile
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Events Section (/node/events) with real Glitchcraft 2.0, SANDBOX V2.0/V1.0, Internal CTF, Decipher
 */
export function EventsSectionView() {
  const [rsvpedIds, setRsvpedIds] = useState<number[]>([]);

  const toggleRsvp = (id: number) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mt-8 space-y-5">
      {AEGIS_EVENTS.map((evt) => {
        const isSaved = rsvpedIds.includes(evt.id);

        return (
          <div
            key={evt.id}
            className="overflow-hidden border border-copper/35 bg-obsidian/82"
          >
            <div className="grid grid-cols-1 items-stretch sm:grid-cols-12">
              <div className="flex h-52 items-center justify-center overflow-hidden bg-obsidian p-2 sm:col-span-5 sm:h-auto sm:min-h-[210px]">
                <img
                  src={evt.thumbnail}
                  alt={evt.title}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-4 sm:col-span-7 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[9px] tracking-[0.2em] uppercase">
                  <span className="inline-flex items-center gap-1.5 text-copper">
                    <Calendar className="h-3.5 w-3.5" />
                    {evt.date} · {evt.duration}
                  </span>
                  <span className="border border-ink/25 px-2 py-0.5 text-ink/80">
                    {evt.type}
                  </span>
                </div>

                <h2 className="mt-2 font-sans text-lg font-medium text-ink">
                  {evt.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                  {evt.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {evt.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-copper/30 bg-plum/60 px-2 py-0.5 text-[9px] text-ink/80"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-ink/65">
                    <MapPin className="h-3.5 w-3.5 text-copper" />
                    {evt.eligibility}
                  </span>

                  <div className="flex items-center gap-2">
                    {evt.ctaLink && (
                      <a
                        href={evt.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-ink/30 px-2.5 py-1 text-[10px] tracking-[0.14em] text-ink uppercase hover:border-copper"
                      >
                        Devfolio <ArrowUpRight className="h-3 w-3 text-copper" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleRsvp(evt.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1 text-[10px] tracking-[0.16em] uppercase transition-colors ${
                        isSaved
                          ? 'border-[#3CA368] bg-emerald-mid/60 text-ink'
                          : 'border-copper bg-plum/70 text-ink hover:bg-copper hover:text-obsidian'
                      }`}
                    >
                      {isSaved && <CheckCircle2 className="h-3.5 w-3.5 text-[#3CA368]" />}
                      <span>{isSaved ? 'Seat Reserved' : 'RSVP Seat'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Sandbox Section (/node/sandbox)
 */
export function SandboxSectionView() {
  return (
    <div className="mt-8 space-y-5">
      <div className="grid grid-cols-2 gap-3 border border-copper/35 bg-obsidian/80 p-4 sm:grid-cols-4">
        {[
          { label: 'Prize Pool', value: '₹65,000+' },
          { label: 'Projects', value: '48+' },
          { label: 'Participants', value: '240+' },
          { label: 'Duration', value: '24+ hrs' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-[9px] tracking-[0.18em] text-ink/55 uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-sans text-lg font-medium text-copper">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-copper uppercase">
          <Trophy className="h-3.5 w-3.5" />
          <span>Sandbox V1.0 Top Projects</span>
        </div>
        {AEGIS_SANDBOX_WINNERS.map((item) => (
          <div
            key={item.project}
            className="border-l-2 border-copper bg-obsidian/78 p-4"
          >
            <div className="flex items-center justify-between text-[9px] tracking-[0.18em] text-copper uppercase">
              <span>{item.rank}</span>
              <span className="text-ink/65">{item.team}</span>
            </div>
            <h2 className="mt-1 font-sans text-base font-medium text-ink">
              {item.project}
            </h2>
            <p className="mt-1 text-xs text-ink/75">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * GlitchCraft Section (/node/glitchcraft)
 */
export function GlitchcraftSectionView() {
  return (
    <div className="mt-8 space-y-5">
      <div className="grid grid-cols-2 gap-3 border border-copper/35 bg-obsidian/80 p-4 sm:grid-cols-4">
        {[
          { label: 'Prize Pool', value: '₹10,000+' },
          { label: 'Missions', value: '07' },
          { label: 'Teams', value: '50+' },
          { label: 'Edition 2.0', value: 'Mar 2026' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-[9px] tracking-[0.18em] text-ink/55 uppercase">
              {stat.label}
            </div>
            <div className="mt-1 font-sans text-base font-medium text-copper">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {AEGIS_GLITCHCRAFT_MISSIONS.map((mission) => (
          <div
            key={mission.title}
            className="border border-ink/20 bg-obsidian/80 p-4"
          >
            <div className="flex items-center justify-between text-[9px] tracking-[0.18em] text-copper uppercase">
              <span>{mission.category}</span>
              <span className="inline-flex items-center gap-1 text-ink/80">
                <Gift className="h-3 w-3 text-copper" />
                {mission.prize}
              </span>
            </div>
            <h3 className="mt-1.5 font-sans text-sm font-medium text-ink">
              {mission.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink/72">
              {mission.desc}
            </p>
            <div className="mt-2.5 border-t border-ink/10 pt-2 text-[10px] text-ink/55">
              Coordinators: {mission.coordinators}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Achievements Section (/node/achievements) with real AEGIS honors & photos.
 * Hovering any Hall of Fame item enlarges it smoothly for a bigger view.
 */
export function AchievementsSectionView() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="mt-8 space-y-5">
      {AEGIS_ACHIEVEMENTS.map((item) => {
        const isHovered = hoveredId === item.id;
        const isDimmed = hoveredId !== null && !isHovered;

        return (
          <motion.article
            key={item.id}
            tabIndex={0}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId(null)}
            animate={{
              scale: isHovered ? 1.07 : isDimmed ? 0.985 : 1,
              opacity: isDimmed ? 0.62 : 1,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className={`relative overflow-hidden border bg-obsidian/92 outline-none transition-colors duration-300 ${
              isHovered
                ? 'z-30 border-copper shadow-[0_24px_64px_rgba(0,0,0,0.88),0_0_28px_color-mix(in srgb, var(--palette-accent) 34%, transparent)]'
                : 'z-10 border-copper/35'
            }`}
          >
            <div className="grid grid-cols-1 items-stretch sm:grid-cols-12">
              <div
                className={`flex items-center justify-center overflow-hidden bg-obsidian p-2 transition-all duration-300 ${
                  isHovered
                    ? 'h-64 sm:col-span-6 sm:h-auto sm:min-h-[260px]'
                    : 'h-52 sm:col-span-5 sm:h-auto sm:min-h-[204px]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`max-h-full max-w-full object-contain transition-all duration-300 ${
                    isHovered ? 'brightness-110' : 'brightness-95'
                  }`}
                />
              </div>
              <div
                className={`p-4 transition-all duration-300 sm:p-5 ${
                  isHovered ? 'sm:col-span-6' : 'sm:col-span-7'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-copper uppercase">
                    <Award className="h-3.5 w-3.5" />
                    #{item.id} · {item.date} · {item.subtitle}
                  </span>
                  <span className="border border-copper/45 px-2 py-0.5 text-[9px] tracking-[0.18em] text-copper uppercase">
                    {item.rank}
                  </span>
                </div>
                <h2
                  className={`mt-2 font-sans font-medium text-ink transition-all duration-300 ${
                    isHovered ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                  }`}
                >
                  {item.title}
                </h2>
                <p
                  className={`mt-1.5 leading-relaxed text-ink/80 transition-all duration-300 ${
                    isHovered ? 'text-sm' : 'text-xs sm:text-sm'
                  }`}
                >
                  {item.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-ink/10 pt-3">
                  {item.members.map((m) => (
                    <span
                      key={m}
                      className={`border px-2 py-0.5 text-[10px] transition-colors ${
                        isHovered
                          ? 'border-copper/55 bg-plum/85 text-ink'
                          : 'border-ink/20 bg-plum/55 text-ink/85'
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

/**
 * Gallery Section (/node/gallery) with real Sandbox, Glitchcraft, Internal CTF, Decipher albums
 */
export function GallerySectionView() {
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');

  const photos = useMemo(() => {
    if (selectedAlbum === 'all') {
      return AEGIS_GALLERY_ALBUMS.flatMap((album) =>
        album.photos.map((src) => ({ album: album.name, src }))
      );
    }
    const found = AEGIS_GALLERY_ALBUMS.find((a) => a.id === selectedAlbum);
    return found ? found.photos.map((src) => ({ album: found.name, src })) : [];
  }, [selectedAlbum]);

  const [spotlight, setSpotlight] = useState<{ album: string; src: string } | null>(null);

  return (
    <div className="mt-8 space-y-5">
      {/* Album filters */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedAlbum('all')}
          className={`cursor-pointer border px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase transition-colors ${
            selectedAlbum === 'all'
              ? 'border-copper bg-plum text-ink'
              : 'border-ink/20 bg-obsidian/70 text-ink/65 hover:border-copper/60'
          }`}
        >
          All Events ({AEGIS_GALLERY_ALBUMS.reduce((acc, a) => acc + a.photos.length, 0)})
        </button>
        {AEGIS_GALLERY_ALBUMS.map((album) => (
          <button
            key={album.id}
            type="button"
            onClick={() => setSelectedAlbum(album.id)}
            className={`cursor-pointer border px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase transition-colors ${
              selectedAlbum === album.id
                ? 'border-copper bg-plum text-ink'
                : 'border-ink/20 bg-obsidian/70 text-ink/65 hover:border-copper/60'
            }`}
          >
            {album.name}
          </button>
        ))}
      </div>

      {/* Selected photo spotlight */}
      {spotlight && (
        <div className="border border-copper/55 bg-obsidian/90 p-3">
          <div className="mb-2 flex items-center justify-between text-[10px] tracking-[0.18em] text-copper uppercase">
            <span>Selected Photo // {spotlight.album}</span>
            <button
              type="button"
              onClick={() => setSpotlight(null)}
              className="cursor-pointer text-ink/70 hover:text-ink"
            >
              Close
            </button>
          </div>
          <img
            src={spotlight.src}
            alt={spotlight.album}
            className="max-h-[340px] w-full object-contain bg-black/50"
          />
        </div>
      )}

      {/* Photo Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, idx) => (
          <button
            key={`${photo.src}-${idx}`}
            type="button"
            onClick={() => setSpotlight(photo)}
            className="group cursor-pointer overflow-hidden border border-ink/20 bg-obsidian text-left transition-all hover:border-copper"
          >
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-obsidian p-1.5">
              <img
                src={photo.src}
                alt={photo.album}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="border-t border-ink/12 px-2.5 py-1.5 text-[9px] tracking-[0.14em] text-copper uppercase">
              {photo.album}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Location Section (/node/location) — DSCE Bengaluru
 */
export function LocationSectionView() {
  return (
    <div className="mt-8 space-y-5">
      <div className="border border-copper/45 bg-obsidian/82 p-5">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-copper uppercase">
          <MapPin className="h-3.5 w-3.5" />
          <span>{AEGIS_LOCATION.coordinates}</span>
        </div>
        <h2 className="mt-2 font-sans text-lg font-medium text-ink">
          {AEGIS_LOCATION.institution}
        </h2>
        <div className="mt-1 text-sm text-copper">{AEGIS_LOCATION.department}</div>
        <p className="mt-2 text-xs leading-relaxed text-ink/80">
          {AEGIS_LOCATION.address}
        </p>
        <p className="mt-1 text-[11px] text-ink/60">
          {AEGIS_LOCATION.accreditation}
        </p>

        {/* Campus Venue Preview */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {AEGIS_LOCATION.venueImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="DSCE Event Venue"
              className="aspect-video w-full border border-ink/20 object-cover"
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-ink/12 pt-4 sm:grid-cols-2">
          <div>
            <div className="text-[9px] tracking-[0.18em] text-copper uppercase">
              Faculty Coordinator
            </div>
            <div className="mt-1 text-xs text-ink/85">
              {AEGIS_LOCATION.facultyCoordinator}
            </div>
          </div>
          <div>
            <div className="text-[9px] tracking-[0.18em] text-copper uppercase">
              Student Coordinators
            </div>
            <div className="mt-1 text-xs text-ink/85">
              {AEGIS_LOCATION.studentCoordinators.join(' · ')}
            </div>
          </div>
        </div>

        <a
          href={AEGIS_LOCATION.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 border border-copper px-3.5 py-2 text-[10px] tracking-[0.2em] text-ink uppercase transition-colors hover:bg-copper hover:text-obsidian"
        >
          <span>Open DSCE on Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

/**
 * Contact Us Section (/node/contact) — Real AEGIS email, coordinator phones, LinkedIn & Instagram
 */
export function ContactSectionView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Events & Sponsorship');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Official Email + Coordinator Phones */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="border border-ink/20 bg-obsidian/80 p-4">
          <div className="text-[9px] tracking-[0.18em] text-copper uppercase">
            Official Club Email
          </div>
          <a
            href={`mailto:${AEGIS_CONTACT.email}`}
            className="mt-1.5 inline-flex items-center gap-2 text-xs text-ink hover:text-copper"
          >
            <Mail className="h-3.5 w-3.5 text-copper" />
            {AEGIS_CONTACT.email}
          </a>
          <div className="mt-3 text-[9px] tracking-[0.18em] text-copper uppercase">
            Faculty Advisor
          </div>
          <div className="mt-1 text-xs text-ink/80">
            {AEGIS_CONTACT.facultyCoordinator}
          </div>
        </div>

        <div className="border border-ink/20 bg-obsidian/80 p-4">
          <div className="text-[9px] tracking-[0.18em] text-copper uppercase">
            Contact Numbers
          </div>
          <div className="mt-1.5 space-y-1.5">
            {AEGIS_CONTACT.phones.map((p) => (
              <a
                key={p.name}
                href={`tel:${p.number.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-xs text-ink/85 hover:text-copper"
              >
                <Phone className="h-3 w-3 text-copper" />
                <span>
                  {p.name} — {p.number}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {AEGIS_CONTACT.socials.map((soc) => (
          <a
            key={soc.label}
            href={soc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-ink/20 bg-obsidian/78 px-3.5 py-2.5 text-xs text-ink transition-colors hover:border-copper hover:text-copper"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Share2 className="h-3.5 w-3.5 shrink-0 text-copper" />
              <span className="truncate">{soc.label}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-copper" />
          </a>
        ))}
      </div>

      {/* Message Form */}
      {submitted ? (
        <div className="border border-[#3CA368] bg-emerald-mid/40 p-5">
          <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-ink uppercase">
            <CheckCircle2 className="h-4 w-4 text-[#3CA368]" />
            <span>Signal Transmitted</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink/85">
            Thanks, {name}. Your message regarding <strong className="text-copper">{topic}</strong> has been prepared for AEGIS coordinators ({AEGIS_CONTACT.email}).
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-4 cursor-pointer border border-ink/40 px-3 py-1.5 text-[10px] tracking-[0.18em] text-ink uppercase hover:border-copper"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-copper/35 bg-obsidian/82 p-5"
        >
          <div className="text-[10px] tracking-[0.2em] text-copper uppercase">
            Direct Transmission // {AEGIS_CONTACT.studentCoordinators.join(' · ')}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-[10px] tracking-[0.16em] text-ink/70 uppercase">
              Your Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="mt-1.5 w-full border border-ink/25 bg-emerald-deep/30 px-3 py-2 text-xs text-ink placeholder:text-ink/35 focus:border-copper focus:outline-none"
              />
            </label>

            <label className="block text-[10px] tracking-[0.16em] text-ink/70 uppercase">
              Email Address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.edu"
                className="mt-1.5 w-full border border-ink/25 bg-emerald-deep/30 px-3 py-2 text-xs text-ink placeholder:text-ink/35 focus:border-copper focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-[10px] tracking-[0.16em] text-ink/70 uppercase">
            Topic
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 w-full border border-ink/25 bg-obsidian px-3 py-2 text-xs text-ink focus:border-copper focus:outline-none"
            >
              <option value="Events & Sponsorship">Events &amp; Sponsorship</option>
              <option value="Joining AEGIS">Joining AEGIS</option>
              <option value="SANDBOX / GlitchCraft Inquiry">SANDBOX / GlitchCraft Inquiry</option>
              <option value="Workshop Collaboration">Workshop Collaboration</option>
            </select>
          </label>

          <label className="block text-[10px] tracking-[0.16em] text-ink/70 uppercase">
            Message
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message to AEGIS Cyber Security Club..."
              className="mt-1.5 w-full border border-ink/25 bg-emerald-deep/30 px-3 py-2 text-xs text-ink placeholder:text-ink/35 focus:border-copper focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 border border-copper bg-plum px-4 py-2 text-[11px] tracking-[0.2em] text-ink uppercase transition-colors hover:bg-copper hover:text-obsidian"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Transmit Message</span>
          </button>
        </form>
      )}
    </div>
  );
}
