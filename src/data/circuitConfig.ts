import { assetUrl } from '../utils/assetUrl';
import {
  AEGIS_ACHIEVEMENTS,
  AEGIS_EVENTS,
  AEGIS_MEMBERS,
} from './aegisClubData';

export type DestinationType = 'internal' | 'external';

export type PanelVisualType =
  | 'fingerprint'
  | 'handprint'
  | 'spectrum'
  | 'scanline-silhouette'
  | 'portrait'
  | 'constellation-tall'
  | 'interference'
  | 'rec-pin'
  | 'network-square'
  | 'horizon-grain'
  | 'serpentine'
  | 'topographic';

export interface CircuitPathConfig {
  id: string;
  /** SVG path d attribute in 1000x1360 canvas coordinates */
  d: string;
  /** Panels associated with this pathway so hovering/clicking illuminates it */
  panelIds: string[];
  /** Optional square PCB junction/via coordinates along the trace */
  junctions?: Array<{ x: number; y: number }>;
  /** Stroke width in canvas units */
  strokeWidth?: number;
  /** Whether glowing signal pulses travel along this trace automatically */
  hasPulse?: boolean;
  /** Pulse animation duration in seconds */
  pulseDuration?: number;
  /** Pulse delay in seconds */
  pulseDelay?: number;
  /** Draw animation delay on initial load */
  drawDelay?: number;
  /** Tone: primary copper-orange or secondary warm-white / muted orange */
  variant?: 'copper' | 'muted' | 'white';
}

export interface PanelTelemetrySection {
  heading: string;
  metric: string;
  body: string;
}

export type ClubSectionKind =
  | 'about'
  | 'members'
  | 'events'
  | 'achievements'
  | 'gallery'
  | 'contact'
  | 'location'
  | 'sandbox'
  | 'glitchcraft'
  | 'faculty'
  | 'standard';

export interface VisualPanelConfig {
  id: string;
  slug: string;
  title: string;
  code: string;
  category: string;
  shortDescription: string;
  sectionKind: ClubSectionKind;
  /** Coordinates in 1000x1360 desktop canvas */
  position: {
    x: number;
    y: number;
  };
  width: number;
  height: number;
  /** Optional custom image asset path (from /assets/...) */
  imageSrc?: string;
  /** Procedural/hybrid visual renderer type */
  visualType: PanelVisualType;
  destinationType: DestinationType;
  destinationUrl: string;
  /** IDs of all circuit traces connecting this panel back to the central chip */
  associatedPathIds: string[];
  /** Border treatment matching the artwork's varied framing */
  borderVariant: 'thin-white' | 'subtle-copper' | 'frameless' | 'open-corner';
  /** Optional decorative dots / markings attached to the panel */
  decorativeMeta?: {
    rightDots?: number;
    rightOrangeDots?: number;
    targetReticle?: boolean;
    microLabel?: string;
    coordinates?: string;
    externalLabel?: string;
  };
  /** Rich content rendered on internal DestinationPage */
  pageContent?: {
    lead: string;
    signalFreq: string;
    latency: string;
    sector: string;
    sections: PanelTelemetrySection[];
    archiveNotes: string[];
  };
}

export interface FloatingDotConfig {
  id: string;
  x: number;
  y: number;
  r: number;
  color: 'orange' | 'white';
  opacity?: number;
  pulse?: boolean;
}

export const CANVAS_VIEWBOX = {
  width: 1000,
  height: 1360,
} as const;

export const CENTRAL_CHIP_BOUNDS = {
  x: 340,
  y: 395,
  width: 325,
  height: 290,
  cx: 502.5,
  cy: 540,
} as const;

/**
 * All SVG circuit pathways emerging from the central microchip (AEGIS About)
 * and branching downward and outward to each AEGIS club section panel.
 */
export const CIRCUIT_PATHS: CircuitPathConfig[] = [
  {
    id: 'path-members',
    d: 'M 340 622 L 304 622 Q 282 622 272 642 L 256 695',
    panelIds: ['club-members'],
    junctions: [{ x: 292, y: 626 }],
    strokeWidth: 1.5,
    hasPulse: true,
    pulseDuration: 4.2,
    pulseDelay: 0.4,
    drawDelay: 0.35,
    variant: 'copper',
  },
  {
    id: 'path-gallery-branch',
    d: 'M 224 837 L 182 872 Q 166 886 154 905',
    panelIds: ['club-members', 'club-gallery'],
    junctions: [{ x: 194, y: 862 }],
    strokeWidth: 1.45,
    hasPulse: true,
    pulseDuration: 4.8,
    pulseDelay: 1.1,
    drawDelay: 0.65,
    variant: 'copper',
  },
  {
    id: 'path-projects-left',
    d: 'M 466 685 L 466 812 Q 466 868 424 898 L 372 930 Q 354 940 354 952',
    panelIds: ['club-sandbox'],
    junctions: [{ x: 466, y: 786 }],
    strokeWidth: 1.5,
    hasPulse: true,
    pulseDuration: 5.0,
    pulseDelay: 0.8,
    drawDelay: 0.45,
    variant: 'copper',
  },
  {
    id: 'path-projects-inner',
    d: 'M 482 685 L 482 848 Q 482 924 436 958 L 414 976',
    panelIds: ['club-sandbox'],
    junctions: [{ x: 482, y: 822 }],
    strokeWidth: 1.35,
    hasPulse: false,
    drawDelay: 0.55,
    variant: 'muted',
  },
  {
    id: 'path-archive-sweep',
    d: 'M 496 685 L 496 942 Q 496 1028 432 1084 L 288 1172 Q 240 1200 176 1222',
    panelIds: ['club-faculty'],
    junctions: [
      { x: 496, y: 908 },
      { x: 356, y: 1134 },
    ],
    strokeWidth: 1.5,
    hasPulse: true,
    pulseDuration: 6.2,
    pulseDelay: 1.6,
    drawDelay: 0.7,
    variant: 'copper',
  },
  {
    id: 'path-resources-trunk',
    d: 'M 510 685 L 510 1046 Q 510 1118 468 1176 L 424 1232 Q 414 1244 414 1245',
    panelIds: ['club-ctf'],
    junctions: [{ x: 510, y: 942 }],
    strokeWidth: 1.55,
    hasPulse: true,
    pulseDuration: 5.5,
    pulseDelay: 2.0,
    drawDelay: 0.6,
    variant: 'copper',
  },
  {
    id: 'path-workshops-center',
    d: 'M 524 685 L 524 878 Q 524 906 544 926 L 568 952 Q 578 964 578 992',
    panelIds: ['club-glitchcraft'],
    junctions: [{ x: 524, y: 836 }],
    strokeWidth: 1.5,
    hasPulse: true,
    pulseDuration: 4.4,
    pulseDelay: 1.3,
    drawDelay: 0.5,
    variant: 'copper',
  },
  {
    id: 'path-contact-drop',
    d: 'M 538 685 L 538 898 Q 538 936 566 964 L 584 982 L 584 1148 Q 584 1192 612 1222 L 642 1265',
    panelIds: ['club-glitchcraft', 'club-contact'],
    junctions: [
      { x: 538, y: 868 },
      { x: 584, y: 1168 },
    ],
    strokeWidth: 1.45,
    hasPulse: true,
    pulseDuration: 6.4,
    pulseDelay: 2.4,
    drawDelay: 0.8,
    variant: 'copper',
  },
  {
    id: 'path-achievements-east',
    d: 'M 560 685 L 560 742 Q 560 768 584 780 L 634 804 Q 648 812 652 822',
    panelIds: ['club-achievements'],
    junctions: [{ x: 598, y: 787 }],
    strokeWidth: 1.55,
    hasPulse: true,
    pulseDuration: 3.9,
    pulseDelay: 0.6,
    drawDelay: 0.42,
    variant: 'copper',
  },
  {
    id: 'path-join-white-bridge',
    d: 'M 648 662 L 712 624 L 778 584',
    panelIds: ['club-teams'],
    junctions: [{ x: 718, y: 620 }],
    strokeWidth: 1.25,
    hasPulse: true,
    pulseDuration: 4.0,
    pulseDelay: 0.9,
    drawDelay: 0.55,
    variant: 'white',
  },
  {
    id: 'path-events-white-bridge',
    d: 'M 778 640 L 748 688 L 836 734 L 910 752',
    panelIds: ['club-teams', 'club-events'],
    strokeWidth: 1.15,
    hasPulse: false,
    drawDelay: 0.75,
    variant: 'white',
  },
  {
    id: 'path-location-branch',
    d: 'M 792 858 L 826 882 Q 842 894 852 908',
    panelIds: ['club-achievements', 'club-location'],
    strokeWidth: 1.45,
    hasPulse: true,
    pulseDuration: 4.5,
    pulseDelay: 1.7,
    drawDelay: 0.78,
    variant: 'copper',
  },
  {
    id: 'path-community-southeast',
    d: 'M 762 933 L 796 1004 Q 808 1032 822 1085',
    panelIds: ['club-achievements', 'club-founders'],
    junctions: [{ x: 794, y: 1000 }],
    strokeWidth: 1.45,
    hasPulse: true,
    pulseDuration: 4.6,
    pulseDelay: 1.9,
    drawDelay: 0.85,
    variant: 'copper',
  },
  {
    id: 'path-contact-to-community',
    d: 'M 746 1296 L 786 1258 Q 806 1238 824 1217',
    panelIds: ['club-contact', 'club-founders'],
    strokeWidth: 1.35,
    hasPulse: false,
    drawDelay: 0.95,
    variant: 'muted',
  },
  {
    id: 'path-resources-tail',
    d: 'M 454 1292 Q 512 1304 548 1344',
    panelIds: ['club-ctf'],
    strokeWidth: 1.2,
    hasPulse: false,
    drawDelay: 1.0,
    variant: 'white',
  },
];

export const SHORT_PANEL_LABELS: Record<string, string> = {
  members: 'Members',
  teams: 'Squads',
  events: 'Events',
  gallery: 'Gallery',
  achievements: 'Awards',
  sandbox: 'SANDBOX',
  glitchcraft: 'GlitchCraft',
  location: 'Location',
  founders: 'Founders',
  faculty: 'Faculty',
  'ctf-challenges': 'CTFs',
  contact: 'Contact',
};

export function getShortPanelLabel(slug: string, fallback: string): string {
  return SHORT_PANEL_LABELS[slug] ?? fallback;
}

/**
 * Centralized AEGIS Cyber Security Club destination panels.
 */
export const VISUAL_PANELS: VisualPanelConfig[] = [
  {
    id: 'club-members',
    slug: 'members',
    title: 'Members & Teams',
    code: 'AEGIS // 01-MEMBERS',
    category: 'Roster 2025–26',
    sectionKind: 'members',
    shortDescription: 'Faculty Convenors, Founder Leads, Tech, Operations, Media, Cultural & Alumni.',
    position: { x: 185, y: 695 },
    width: 142,
    height: 142,
    visualType: 'fingerprint',
    destinationType: 'internal',
    destinationUrl: '/node/members',
    associatedPathIds: ['path-members', 'path-gallery-branch'],
    borderVariant: 'frameless',
    decorativeMeta: {
      rightDots: 4,
      microLabel: `ROSTER // ${AEGIS_MEMBERS.length} PROFILES`,
      coordinates: 'DIR-01 // CSCY',
    },
    pageContent: {
      lead: 'Meet the Faculty Convenors, Founder Leads (2024–2025), and student squads across Tech, Operations, Media, Cultural, and Alumni powering AEGIS at DSCE.',
      signalFreq: `${AEGIS_MEMBERS.length} Members`,
      latency: '4 Squads',
      sector: 'AEGIS MEMBER DIRECTORY',
      sections: [],
      archiveNotes: [
        'Department of Computer Science & Engineering (Cyber Security), DSCE Bengaluru.',
      ],
    },
  },
  {
    id: 'club-teams',
    slug: 'teams',
    title: 'Club Squads & Roles',
    code: 'AEGIS // 02-TEAMS',
    category: 'Four Divisions',
    sectionKind: 'standard',
    shortDescription: 'Tech, Operations, Media, and Cultural squads working across campus.',
    position: { x: 778, y: 515 },
    width: 142,
    height: 144,
    imageSrc: assetUrl('/assets/panel-handprint.jpg'),
    visualType: 'handprint',
    destinationType: 'internal',
    destinationUrl: '/node/teams',
    associatedPathIds: ['path-join-white-bridge', 'path-events-white-bridge'],
    borderVariant: 'frameless',
    decorativeMeta: {
      microLabel: 'SQUADS // 4 TEAMS',
      coordinates: 'ORG-02 // TEAMS',
    },
    pageContent: {
      lead: 'AEGIS operates through four specialized student squads mentored by Cyber Security department faculty.',
      signalFreq: '4 Divisions',
      latency: 'Year-Round',
      sector: 'CLUB STRUCTURE',
      sections: [
        {
          heading: 'Tech Team (Led by Keshav Lath & Devansh Pateriya)',
          metric: 'SECURITY + DEV',
          body: 'Builds CTF challenges, hackathon infrastructure, cloud/Linux labs, and security prototypes.',
        },
        {
          heading: 'Operations Team (Led by Yatish Balu & Sahas)',
          metric: 'LOGISTICS',
          body: 'Coordinates 24-hour hackathons, GlitchCraft missions, participant hospitality, and sponsorships.',
        },
        {
          heading: 'Media & Cultural Teams (Shrestha Chandra · Sourajit)',
          metric: 'DESIGN + STAGE',
          body: 'Drives event photography, visual storytelling, video edits, anchoring, esports, and cultural battles.',
        },
      ],
      archiveNotes: [
        'Previous 2025–2026 leads include Samarth BC, Z35Tyyyy, Lochan Arun, Dhruthi G P, Nikita Kulshreshtha, Afraz Ahmed, Manyu, and Srushti Hugar.',
      ],
    },
  },
  {
    id: 'club-events',
    slug: 'events',
    title: 'Events & Hackathons',
    code: 'AEGIS // 03-EVENTS',
    category: 'Flagship Missions',
    sectionKind: 'events',
    shortDescription: 'Glitchcraft 2.0, SANDBOX V2.0 & V1.0, Internal CTF, and Decipher.',
    position: { x: 910, y: 682 },
    width: 82,
    height: 182,
    visualType: 'spectrum',
    destinationType: 'internal',
    destinationUrl: '/node/events',
    associatedPathIds: ['path-join-white-bridge', 'path-events-white-bridge'],
    borderVariant: 'frameless',
    decorativeMeta: {
      microLabel: `${AEGIS_EVENTS.length} EDITIONS`,
      coordinates: 'EVT-03 // MISSIONS',
    },
    pageContent: {
      lead: 'From 24-hour international cybersecurity hackathons to 12-hour multi-disciplinary tech fests and intense CTFs hosted at DSCE, Bengaluru.',
      signalFreq: `${AEGIS_EVENTS.length} Events`,
      latency: '240+ Hackers',
      sector: 'AEGIS EVENTS ARCHIVE',
      sections: [],
      archiveNotes: [
        'All flagship events take place in-person at Dayananda Sagar College of Engineering, Bengaluru.',
      ],
    },
  },
  {
    id: 'club-gallery',
    slug: 'gallery',
    title: 'Event Gallery',
    code: 'AEGIS // 04-GALLERY',
    category: 'Captured Moments',
    sectionKind: 'gallery',
    shortDescription: 'Photo archives from Sandbox 2025, Glitchcraft 2025, Internal CTF & Decipher.',
    position: { x: 78, y: 905 },
    width: 122,
    height: 120,
    visualType: 'scanline-silhouette',
    destinationType: 'internal',
    destinationUrl: '/node/gallery',
    associatedPathIds: ['path-members', 'path-gallery-branch'],
    borderVariant: 'frameless',
    decorativeMeta: {
      targetReticle: true,
      microLabel: '4 ALBUMS // 24+ PHOTOS',
      coordinates: 'GAL-04 // MEDIA',
    },
    pageContent: {
      lead: 'Moments captured across our flagship hackathons, tech fests, and Capture The Flag battles.',
      signalFreq: '4 Albums',
      latency: '2024–2025',
      sector: 'AEGIS PHOTO GALLERY',
      sections: [],
      archiveNotes: [
        'Filter by Sandbox 2025, Glitchcraft 2025, Internal CTF 2025, or Decipher 2024.',
      ],
    },
  },
  {
    id: 'club-achievements',
    slug: 'achievements',
    title: 'Achievements & Hall of Fame',
    code: 'AEGIS // 05-AWARDS',
    category: 'Legacy & Wins',
    sectionKind: 'achievements',
    shortDescription: 'SIH 2025 Winner, HackSky 3rd, Udaya 1.0, Code of Honour 2.0 & IEEE Wins.',
    position: { x: 652, y: 795 },
    width: 140,
    height: 138,
    imageSrc: assetUrl('/assets/panel-face.jpg'),
    visualType: 'portrait',
    destinationType: 'internal',
    destinationUrl: '/node/achievements',
    associatedPathIds: ['path-achievements-east', 'path-location-branch', 'path-community-southeast'],
    borderVariant: 'open-corner',
    decorativeMeta: {
      microLabel: `${AEGIS_ACHIEVEMENTS.length} HONORS`,
      coordinates: 'AWD-05 // LEGACY',
    },
    pageContent: {
      lead: 'National hackathon victories, inter-university championships, and cybersecurity awards earned by AEGIS members.',
      signalFreq: `${AEGIS_ACHIEVEMENTS.length} Titles`,
      latency: 'SIH + IEEE',
      sector: 'AEGIS HALL OF FAME',
      sections: [],
      archiveNotes: [
        'Includes national hackathon podiums and VTU/National sports medals.',
      ],
    },
  },
  {
    id: 'club-sandbox',
    slug: 'sandbox',
    title: 'SANDBOX Hackathon',
    code: 'AEGIS // 06-SANDBOX',
    category: '24hr Hackathon',
    sectionKind: 'sandbox',
    shortDescription: '₹65,000+ prize pool, 48+ projects, 240+ participants & winning builds.',
    position: { x: 288, y: 952 },
    width: 126,
    height: 202,
    visualType: 'constellation-tall',
    destinationType: 'internal',
    destinationUrl: '/node/sandbox',
    associatedPathIds: ['path-projects-left', 'path-projects-inner'],
    borderVariant: 'frameless',
    decorativeMeta: {
      rightOrangeDots: 3,
      rightDots: 3,
      microLabel: '48+ PROJECTS // 240+',
      coordinates: 'SBX-06 // HACK',
    },
    pageContent: {
      lead: 'Sandbox is AEGIS’s flagship 24-hour cybersecurity hackathon at DSCE Bengaluru—featuring SANDBOX V1.0 (March 2025) and SANDBOX V2.0 (7th & 8th March 2026).',
      signalFreq: '240+ Hackers',
      latency: '₹65,000+ Pool',
      sector: 'SANDBOX RECAP & V2.0',
      sections: [],
      archiveNotes: [
        'Devfolio overview available for both Sandbox V1.0 and Sandbox V2.0.',
      ],
    },
  },
  {
    id: 'club-glitchcraft',
    slug: 'glitchcraft',
    title: 'GlitchCraft 1.0 & 2.0',
    code: 'AEGIS // 07-GLITCH',
    category: 'Tech & Cultural Fest',
    sectionKind: 'glitchcraft',
    shortDescription: 'Decode the glitch: Decipher Blitz, Escape Enigma, Lens & Lore & Esports.',
    position: { x: 530, y: 992 },
    width: 132,
    height: 122,
    visualType: 'interference',
    destinationType: 'internal',
    destinationUrl: '/node/glitchcraft',
    associatedPathIds: ['path-workshops-center', 'path-contact-drop'],
    borderVariant: 'frameless',
    decorativeMeta: {
      microLabel: '50+ TEAMS // ₹10K+',
      coordinates: 'GC-07 // FEST',
    },
    pageContent: {
      lead: 'GlitchCraft is our multi-disciplinary tech and creativity festival—combining CTF battles, campus escape rooms, storytelling, auctions, and esports.',
      signalFreq: '7 Missions',
      latency: '₹10,000+ Pool',
      sector: 'GLITCHCRAFT FESTIVAL',
      sections: [],
      archiveNotes: [
        'GlitchCraft 2.0 took place on 5th & 6th March, 2026 at DSCE Bangalore.',
      ],
    },
  },
  {
    id: 'club-location',
    slug: 'location',
    title: 'Location & Campus HQ',
    code: 'AEGIS // 08-LOCATION',
    category: 'DSCE Bengaluru',
    sectionKind: 'location',
    shortDescription: 'Dayananda Sagar College of Engineering, Kumaraswamy Layout, Bengaluru.',
    position: { x: 848, y: 892 },
    width: 96,
    height: 156,
    visualType: 'rec-pin',
    destinationType: 'internal',
    destinationUrl: '/node/location',
    associatedPathIds: ['path-achievements-east', 'path-location-branch'],
    borderVariant: 'thin-white',
    decorativeMeta: {
      microLabel: 'DSCE ● BENGALURU',
      coordinates: 'LOC-08 // CAMPUS',
    },
    pageContent: {
      lead: 'Hosted by the Department of CSE (Cyber Security) at Dayananda Sagar College of Engineering, Shavige Malleshwara Hills, Kumaraswamy Layout, Bengaluru - 560111.',
      signalFreq: 'DSCE Campus',
      latency: 'NAAC A Grade',
      sector: 'CAMPUS LOCATION & MAP',
      sections: [],
      archiveNotes: [
        'Autonomous · VTU Belagavi · ISO 9001-2015 Certified Institution.',
      ],
    },
  },
  {
    id: 'club-founders',
    slug: 'founders',
    title: 'Founder Leads & Alumni',
    code: 'AEGIS // 09-FOUNDERS',
    category: '2024–25 Pioneers',
    sectionKind: 'standard',
    shortDescription: 'Founding student leadership & graduated alumni network of AEGIS.',
    position: { x: 780, y: 1085 },
    width: 136,
    height: 132,
    visualType: 'network-square',
    destinationType: 'internal',
    destinationUrl: '/node/founders',
    associatedPathIds: ['path-achievements-east', 'path-community-southeast', 'path-contact-to-community'],
    borderVariant: 'frameless',
    decorativeMeta: {
      microLabel: '2024–25 // FOUNDERS',
      coordinates: 'FND-09 // LEGACY',
    },
    pageContent: {
      lead: 'The 2024–2025 founding student leads who launched AEGIS, Decipher, GlitchCraft, and SANDBOX—alongside our alumni mentors.',
      signalFreq: '10 Founder Leads',
      latency: '2024–2025',
      sector: 'FOUNDING LEADERSHIP',
      sections: [
        {
          heading: 'Club & Technical Leadership',
          metric: 'CORE LEADS',
          body: 'Kewal Dharamshi (Lead), Shreyas Reddy B (Co-Lead), Sahil Raj (Technical Lead), and R Aswin (Technical Co-Lead).',
        },
        {
          heading: 'Operations, Media & Cultural Founders',
          metric: '6 LEADS',
          body: 'Likitha Yogesh & Arantha Shreya (Operations), Shyam S Bharadwaj & Sanjit Kamath (Media), T Harika & Umme Aamina (Cultural).',
        },
      ],
      archiveNotes: [
        'View full profiles and LinkedIn/GitHub links inside the Members & Teams directory.',
      ],
    },
  },
  {
    id: 'club-faculty',
    slug: 'faculty',
    title: 'Faculty Convenors',
    code: 'AEGIS // 10-FACULTY',
    category: 'Dept. of CSCY',
    sectionKind: 'faculty',
    shortDescription: 'Department of CSE (Cyber Security) faculty guiding AEGIS initiatives.',
    position: { x: 42, y: 1175 },
    width: 134,
    height: 130,
    visualType: 'horizon-grain',
    destinationType: 'internal',
    destinationUrl: '/node/faculty',
    associatedPathIds: ['path-archive-sweep'],
    borderVariant: 'frameless',
    decorativeMeta: {
      rightDots: 3,
      microLabel: '7 FACULTY // CSCY',
      coordinates: 'FAC-10 // DEPT',
    },
    pageContent: {
      lead: 'Faculty leadership from the Department of Computer Science & Engineering (Cyber Security) advising AEGIS events, research, and hackathons.',
      signalFreq: '7 Mentors',
      latency: 'DSCE CSCY',
      sector: 'FACULTY ADVISORY',
      sections: [],
      archiveNotes: [
        'Convenor: Dr. Mohammed Tajuddin · Co-Convenor: Dr. Deepthi VS · Event Coordinator: Dr. Rakshitha Kiran P.',
      ],
    },
  },
  {
    id: 'club-ctf',
    slug: 'ctf-challenges',
    title: 'CTFs & Decipher',
    code: 'AEGIS // 11-CTF',
    category: 'Offensive & Defensive',
    sectionKind: 'standard',
    shortDescription: 'Cryptography, Web Exploitation, Forensics, Reverse Engineering & Rapid-Fire CTFs.',
    position: { x: 372, y: 1245 },
    width: 82,
    height: 82,
    visualType: 'serpentine',
    destinationType: 'internal',
    destinationUrl: '/node/ctf-challenges',
    associatedPathIds: ['path-resources-trunk', 'path-resources-tail'],
    borderVariant: 'thin-white',
    decorativeMeta: {
      microLabel: 'CTF // FLAGS',
      coordinates: 'CTF-11 // ARENA',
    },
    pageContent: {
      lead: 'Capture The Flag competitions are the heartbeat of AEGIS—training students in practical problem solving under clock pressure.',
      signalFreq: '3+ CTFs',
      latency: '6–12 Hrs',
      sector: 'CTF & CYBER ARENA',
      sections: [
        {
          heading: 'Decipher & Decipher Blitz',
          metric: 'FLAGSHIP CTF',
          body: 'Rapid-fire cryptography, pattern analysis, and logic puzzles hosted by the Tech Team.',
        },
        {
          heading: 'AEGIS Internal CTF',
          metric: '4 DOMAINS',
          body: '6-hour hands-on contest covering Cryptography, Web Exploitation, Forensics, and Reverse Engineering for 2nd & 3rd year students.',
        },
      ],
      archiveNotes: [
        'Open to beginners and seasoned CTF players across DSCE and visiting colleges.',
      ],
    },
  },
  {
    id: 'club-contact',
    slug: 'contact',
    title: 'Contact Us',
    code: 'AEGIS // 12-CONTACT',
    category: 'Connect with AEGIS',
    sectionKind: 'contact',
    shortDescription: 'Official email, student coordinator phones, LinkedIn, Instagram & inquiry form.',
    position: { x: 590, y: 1265 },
    width: 156,
    height: 86,
    visualType: 'topographic',
    destinationType: 'internal',
    destinationUrl: '/node/contact',
    associatedPathIds: ['path-contact-drop', 'path-contact-to-community'],
    borderVariant: 'frameless',
    decorativeMeta: {
      microLabel: 'EMAIL // SOCIALS',
      coordinates: 'CON-12 // REACH',
    },
    pageContent: {
      lead: 'Reach AEGIS student coordinators, faculty advisors, or official department channels at Dayananda Sagar College of Engineering.',
      signalFreq: '3 Coordinators',
      latency: 'Direct Reach',
      sector: 'CONTACT AEGIS',
      sections: [],
      archiveNotes: [
        'Official Email: aegis-cscyber@dayanandsagar.edu',
      ],
    },
  },
];

/**
 * Floating copper-orange and warm-white dots distributed around the hand,
 * central chip, and lower pathways with balanced spacing.
 */
export const FLOATING_DOTS: FloatingDotConfig[] = [
  { id: 'dot-tr-1', x: 654, y: 42, r: 10.5, color: 'white', opacity: 0.94 },
  { id: 'dot-tr-2', x: 724, y: 42, r: 10.5, color: 'white', opacity: 0.94 },
  { id: 'dot-tr-3', x: 794, y: 42, r: 10.5, color: 'white', opacity: 0.94 },
  { id: 'dot-ur-1', x: 654, y: 100, r: 9.5, color: 'orange', opacity: 0.92 },
  { id: 'dot-ur-2', x: 654, y: 158, r: 9.5, color: 'orange', opacity: 0.92 },
  { id: 'dot-ur-3', x: 794, y: 112, r: 3.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-ur-4', x: 794, y: 138, r: 3.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-ur-5', x: 712, y: 248, r: 3.5, color: 'white', opacity: 0.9 },
  { id: 'dot-ur-6', x: 742, y: 248, r: 3.5, color: 'white', opacity: 0.9 },
  { id: 'dot-tl-1', x: 185, y: 74, r: 7, color: 'orange', opacity: 0.85 },
  { id: 'dot-tl-2', x: 185, y: 118, r: 8.5, color: 'orange', opacity: 0.88 },
  { id: 'dot-tl-3', x: 254, y: 118, r: 8.5, color: 'orange', opacity: 0.88 },
  { id: 'dot-tl-4', x: 386, y: 118, r: 8.5, color: 'orange', opacity: 0.9 },
  { id: 'dot-tl-5', x: 446, y: 118, r: 9, color: 'orange', opacity: 0.9 },
  { id: 'dot-tl-6', x: 562, y: 118, r: 9, color: 'orange', opacity: 0.88 },
  { id: 'dot-lm-1', x: 68, y: 472, r: 10, color: 'orange', opacity: 0.92, pulse: true },
  { id: 'dot-lm-2', x: 68, y: 548, r: 10, color: 'orange', opacity: 0.92 },
  { id: 'dot-cross-c', x: 176, y: 382, r: 3.8, color: 'white', opacity: 0.92 },
  { id: 'dot-cross-n', x: 176, y: 358, r: 3.8, color: 'white', opacity: 0.92 },
  { id: 'dot-cross-s', x: 176, y: 406, r: 3.8, color: 'white', opacity: 0.92 },
  { id: 'dot-cross-w', x: 152, y: 382, r: 3.8, color: 'white', opacity: 0.92 },
  { id: 'dot-cross-e', x: 200, y: 382, r: 3.8, color: 'white', opacity: 0.92 },
  { id: 'dot-rv-1', x: 886, y: 396, r: 4.5, color: 'white', opacity: 0.92 },
  { id: 'dot-rv-2', x: 886, y: 422, r: 4.5, color: 'white', opacity: 0.92 },
  { id: 'dot-rv-3', x: 886, y: 448, r: 4.5, color: 'white', opacity: 0.92 },
  { id: 'dot-ls-1', x: 54, y: 748, r: 3.6, color: 'white', opacity: 0.85 },
  { id: 'dot-ls-2', x: 94, y: 762, r: 3.6, color: 'white', opacity: 0.85 },
  { id: 'dot-ls-3', x: 130, y: 770, r: 3.6, color: 'white', opacity: 0.85 },
  { id: 'dot-ls-4', x: 112, y: 804, r: 3.6, color: 'white', opacity: 0.85 },
  { id: 'dot-ls-5', x: 76, y: 816, r: 3.6, color: 'white', opacity: 0.85 },
  { id: 'dot-lr-1', x: 656, y: 1228, r: 2.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-lr-2', x: 672, y: 1228, r: 2.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-lr-3', x: 688, y: 1228, r: 2.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-lr-4', x: 704, y: 1228, r: 2.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-lr-5', x: 720, y: 1228, r: 2.5, color: 'orange', opacity: 0.78 },
  { id: 'dot-lr-6', x: 938, y: 1110, r: 4.5, color: 'white', opacity: 0.88 },
  { id: 'dot-lr-7', x: 750, y: 1112, r: 4.5, color: 'white', opacity: 0.88 },
];
