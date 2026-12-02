export interface SitePalette {
  id: string;
  name: string;
  mood: string;
  swatches: [string, string, string];
  vars: {
    bg1: string;
    bg2: string;
    surface: string;
    surfaceAlt: string;
    headerBg: string;
    accent: string;
    accentBright: string;
    muted: string;
    ink: string;
    handFilter: string;
  };
}

export const DEFAULT_PALETTE_ID = 'emerald-copper';
export const PALETTE_STORAGE_KEY = 'aegis-temp-palette';

export const SITE_PALETTES: SitePalette[] = [
  {
    id: 'emerald-copper',
    name: 'Emerald & Copper',
    mood: 'Original risograph poster default',
    swatches: ['#164A35', '#171218', '#D97850'],
    vars: {
      bg1: '#164A35',
      bg2: '#0C3024',
      surface: '#171218',
      surfaceAlt: '#26151D',
      headerBg: 'rgba(13, 40, 29, 0.92)',
      accent: '#D97850',
      accentBright: '#F29A72',
      muted: '#A85B43',
      ink: '#E7E3D8',
      handFilter: 'none',
    },
  },
  {
    id: 'midnight-cyan',
    name: 'Midnight Cyan',
    mood: 'Deep navy slate & electric cyan',
    swatches: ['#0D3B4F', '#0B1018', '#38BDF8'],
    vars: {
      bg1: '#0D3B4F',
      bg2: '#071E29',
      surface: '#0B1018',
      surfaceAlt: '#132033',
      headerBg: 'rgba(7, 30, 41, 0.92)',
      accent: '#38BDF8',
      accentBright: '#7DD3FC',
      muted: '#0284C7',
      ink: '#E6F4FA',
      handFilter: 'grayscale(0.55) sepia(0.35) hue-rotate(155deg) saturate(1.45)',
    },
  },
  {
    id: 'crimson-redline',
    name: 'Red Team Crimson',
    mood: 'Smoked obsidian & signal crimson',
    swatches: ['#4A1320', '#140B0F', '#F43F5E'],
    vars: {
      bg1: '#4A1320',
      bg2: '#250810',
      surface: '#140B0F',
      surfaceAlt: '#2D1119',
      headerBg: 'rgba(37, 8, 16, 0.92)',
      accent: '#F43F5E',
      accentBright: '#FDA4AF',
      muted: '#BE123C',
      ink: '#F5EAEB',
      handFilter: 'hue-rotate(-24deg) saturate(1.18)',
    },
  },
  {
    id: 'cobalt-amber',
    name: 'Cobalt & Amber',
    mood: 'Tactical indigo & gold traces',
    swatches: ['#162E63', '#0D101B', '#F59E0B'],
    vars: {
      bg1: '#162E63',
      bg2: '#0B183B',
      surface: '#0D101B',
      surfaceAlt: '#231A38',
      headerBg: 'rgba(11, 24, 59, 0.92)',
      accent: '#F59E0B',
      accentBright: '#FCD34D',
      muted: '#B45309',
      ink: '#F5EFE4',
      handFilter: 'hue-rotate(18deg) saturate(1.12)',
    },
  },
  {
    id: 'matrix-phosphor',
    name: 'Matrix Phosphor',
    mood: 'Terminal emerald & mint glow',
    swatches: ['#0A3F26', '#090E0B', '#34D399'],
    vars: {
      bg1: '#0A3F26',
      bg2: '#051F13',
      surface: '#090E0B',
      surfaceAlt: '#0F291B',
      headerBg: 'rgba(5, 31, 19, 0.92)',
      accent: '#34D399',
      accentBright: '#6EE7B7',
      muted: '#059669',
      ink: '#E5F7EE',
      handFilter: 'grayscale(0.35) sepia(0.25) hue-rotate(96deg) saturate(1.15)',
    },
  },
  {
    id: 'obsidian-gold',
    name: 'Stealth Gold',
    mood: 'Graphite charcoal & champagne gold',
    swatches: ['#272A32', '#0D0E12', '#EAB308'],
    vars: {
      bg1: '#272A32',
      bg2: '#14161B',
      surface: '#0D0E12',
      surfaceAlt: '#221D13',
      headerBg: 'rgba(20, 22, 27, 0.92)',
      accent: '#EAB308',
      accentBright: '#FDE047',
      muted: '#A16207',
      ink: '#F4F0E4',
      handFilter: 'grayscale(0.6) sepia(0.5) saturate(1.15)',
    },
  },
];

export function getPaletteById(id: string): SitePalette {
  return SITE_PALETTES.find((p) => p.id === id) ?? SITE_PALETTES[0];
}

export function loadSavedPaletteId(): string {
  try {
    const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    if (saved && SITE_PALETTES.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return DEFAULT_PALETTE_ID;
}

export function applyPalette(palette: SitePalette): void {
  const root = document.documentElement;
  root.dataset.palette = palette.id;
  root.style.setProperty('--palette-bg-1', palette.vars.bg1);
  root.style.setProperty('--palette-bg-2', palette.vars.bg2);
  root.style.setProperty('--palette-surface', palette.vars.surface);
  root.style.setProperty('--palette-surface-alt', palette.vars.surfaceAlt);
  root.style.setProperty('--palette-header-bg', palette.vars.headerBg);
  root.style.setProperty('--palette-accent', palette.vars.accent);
  root.style.setProperty('--palette-accent-bright', palette.vars.accentBright);
  root.style.setProperty('--palette-muted', palette.vars.muted);
  root.style.setProperty('--palette-ink', palette.vars.ink);
  root.style.setProperty('--palette-hand-filter', palette.vars.handFilter);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', palette.vars.bg2);
  }

  try {
    window.localStorage.setItem(PALETTE_STORAGE_KEY, palette.id);
  } catch {
    // Ignore storage access restrictions
  }
}
