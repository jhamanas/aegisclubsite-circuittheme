export interface SitePalette {
  id: string;
  name: string;
  group: 'classic' | 'combo';
  mood: string;
  swatches: [string, string, string, string];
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
  // Multi-Color Combo Sets (contrasting poster sky, undertone, primary & secondary traces)
  {
    id: 'emerald-copper',
    name: 'Emerald · Plum · Copper',
    group: 'combo',
    mood: 'Original forest, burgundy & copper trio',
    swatches: ['#164A35', '#26151D', '#D97850', '#A85B43'],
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
    id: 'teal-violet-coral',
    name: 'Teal · Violet · Coral',
    group: 'combo',
    mood: 'Deep petrol teal, plum & coral-violet traces',
    swatches: ['#0B4347', '#2B142E', '#FF785A', '#C084FC'],
    vars: {
      bg1: '#0B4347',
      bg2: '#07252B',
      surface: '#140F1C',
      surfaceAlt: '#2B142E',
      headerBg: 'rgba(7, 37, 43, 0.92)',
      accent: '#FF785A',
      accentBright: '#FFA08A',
      muted: '#C084FC',
      ink: '#F2EEF7',
      handFilter: 'hue-rotate(-4deg) saturate(1.12)',
    },
  },
  {
    id: 'sapphire-plum-mint',
    name: 'Sapphire · Plum · Mint',
    group: 'combo',
    mood: 'Royal navy, eggplant & mint + amber dual traces',
    swatches: ['#16336B', '#2C142B', '#2DD4BF', '#F59E0B'],
    vars: {
      bg1: '#16336B',
      bg2: '#0D1B3E',
      surface: '#120E1A',
      surfaceAlt: '#2C142B',
      headerBg: 'rgba(13, 27, 62, 0.92)',
      accent: '#2DD4BF',
      accentBright: '#5EEAD4',
      muted: '#F59E0B',
      ink: '#ECFDF5',
      handFilter: 'grayscale(0.35) sepia(0.28) hue-rotate(132deg) saturate(1.25)',
    },
  },
  {
    id: 'olive-wine-sky',
    name: 'Olive · Wine · Glacier',
    group: 'combo',
    mood: 'Moss olive, bordeaux wine & sky + rust traces',
    swatches: ['#2E3E1F', '#3A141E', '#38BDF8', '#D97850'],
    vars: {
      bg1: '#2E3E1F',
      bg2: '#182211',
      surface: '#141115',
      surfaceAlt: '#3A141E',
      headerBg: 'rgba(24, 34, 17, 0.92)',
      accent: '#38BDF8',
      accentBright: '#7DD3FC',
      muted: '#D97850',
      ink: '#EFECE4',
      handFilter: 'grayscale(0.45) sepia(0.3) hue-rotate(158deg) saturate(1.3)',
    },
  },
  {
    id: 'slate-rust-lime',
    name: 'Slate · Rust · Acid Lime',
    group: 'combo',
    mood: 'Steel slate, terracotta & lime + orange traces',
    swatches: ['#1B3147', '#3A1D16', '#A3E635', '#FB923C'],
    vars: {
      bg1: '#1B3147',
      bg2: '#0F1B29',
      surface: '#161210',
      surfaceAlt: '#3A1D16',
      headerBg: 'rgba(15, 27, 41, 0.92)',
      accent: '#A3E635',
      accentBright: '#BEF264',
      muted: '#FB923C',
      ink: '#F1F5EE',
      handFilter: 'hue-rotate(68deg) saturate(1.1)',
    },
  },
  {
    id: 'aubergine-jade-amber',
    name: 'Aubergine · Jade · Gold',
    group: 'combo',
    mood: 'Deep violet, emerald corner & gold + rose traces',
    swatches: ['#33194D', '#0F3227', '#FBBF24', '#F472B6'],
    vars: {
      bg1: '#33194D',
      bg2: '#1B0D29',
      surface: '#101514',
      surfaceAlt: '#0F3227',
      headerBg: 'rgba(27, 13, 41, 0.92)',
      accent: '#FBBF24',
      accentBright: '#FDE68A',
      muted: '#F472B6',
      ink: '#F7F1E5',
      handFilter: 'hue-rotate(16deg) saturate(1.14)',
    },
  },
  {
    id: 'burgundy-navy-ice',
    name: 'Burgundy · Navy · Ice',
    group: 'combo',
    mood: 'Deep wine, abyssal blue & cyan + rose traces',
    swatches: ['#4C1524', '#122547', '#22D3EE', '#FB7185'],
    vars: {
      bg1: '#4C1524',
      bg2: '#260A13',
      surface: '#0B101B',
      surfaceAlt: '#122547',
      headerBg: 'rgba(38, 10, 19, 0.92)',
      accent: '#22D3EE',
      accentBright: '#67E8F9',
      muted: '#FB7185',
      ink: '#F0F4F8',
      handFilter: 'grayscale(0.45) sepia(0.32) hue-rotate(150deg) saturate(1.4)',
    },
  },

  {
    id: 'cobalt-amber',
    name: 'Cobalt & Amber',
    group: 'combo',
    mood: 'Tactical indigo, violet & gold traces',
    swatches: ['#162E63', '#231A38', '#F59E0B', '#B45309'],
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
    id: 'obsidian-gold',
    name: 'Stealth Gold',
    group: 'combo',
    mood: 'Graphite charcoal, umber & champagne gold',
    swatches: ['#272A32', '#221D13', '#EAB308', '#A16207'],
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

  // Focused Classic Themes
  {
    id: 'midnight-cyan',
    name: 'Midnight Cyan',
    group: 'classic',
    mood: 'Deep navy slate & electric cyan',
    swatches: ['#0D3B4F', '#0B1018', '#38BDF8', '#0284C7'],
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
    group: 'classic',
    mood: 'Smoked obsidian & signal crimson',
    swatches: ['#4A1320', '#2D1119', '#F43F5E', '#BE123C'],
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
    id: 'matrix-phosphor',
    name: 'Emerald Phosphor',
    group: 'classic',
    mood: 'Terminal green & mint glow',
    swatches: ['#0A3F26', '#0F291B', '#34D399', '#059669'],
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
