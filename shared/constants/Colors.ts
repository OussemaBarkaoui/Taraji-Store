
export const GOLD = "#f9b418";
export const DARK_RED = "#9b1917";
export const RED = "#C8102E";
export const BLACK = "#111";
export const BG = "#f5f5f5";
export const COLOR_OPTIONS = [
  { label: 'Red',   hex: '#C8102E' },
  { label: 'Black', hex: '#111111' },
];

/**
 * Hex lookup for every color label used across the product catalog.
 * Keys are lowercased English names. For bi-color labels we return the
 * first color's hex — the label text itself conveys the full pair.
 */
export const COLOR_HEX_MAP: Record<string, string> = {
  black: '#111111',
  white: '#fafafa',
  red: '#C8102E',
  blue: '#1f4fa3',
  'sky blue': '#5fb3e8',
  navy: '#0f2a4a',
  'royal blue': '#0b3cbd',
  yellow: '#f9b418',
  green: '#2d8a3e',
  'dark green': '#1a4a2a',
  teal: '#4dbfbf',
  'peacock green': '#0f7d74',
  gray: '#8a8a8a',
  'light gray': '#c4c4c4',
  'dark gray': '#4a4a4a',
  orange: '#ef7a1a',
  pink: '#f5a7c5',
  beige: '#e8dcc4',
  burgundy: '#800020',
  sand: '#d8c4a0',
  ecru: '#f1e9d2',
  pistachio: '#a4c94a',
  eagle: '#2d2a26',
  wood: '#7a4f2a',
  tiger: '#d97a2a',
  gold: '#f9b418',
  'black & white': '#5c585836',
  'black & red': '#271d1d',
  'black & gold': '#554d27',
  'black & blue': '#12183a',
  'black & gray': '#2c2c2c',
  'red & black': '#C8102E',
  'red & yellow': '#C8102E',
  'white & gold': '#fafafa',
  'blue & black': '#1f4fa3',
  'burgundy mix': '#800020',
};

export const resolveColorHex = (name: string): string =>
  COLOR_HEX_MAP[name.trim().toLowerCase()] ?? '#555';