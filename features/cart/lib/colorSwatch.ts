/**
 * Color name → swatch hex. The catalog uses French/English names (e.g.
 * "Rouge & Jaune", "Noir"), which aren't valid CSS colors, so we map them
 * explicitly. Multi-word names fall back to the first recognized token, then
 * to a neutral grey — never a broken/transparent dot.
 */
const COLOR_HEX: Record<string, string> = {
  white: "#eeeeee", blanc: "#eeeeee",
  black: "#1a1a1a", noir: "#1a1a1a",
  red: "#9b1917", rouge: "#9b1917",
  gold: "#f9b418", or: "#f9b418", yellow: "#f9b418", jaune: "#f9b418",
  green: "#2e7d32", vert: "#2e7d32",
  blue: "#1e57c2", bleu: "#1e57c2",
  gray: "#888888", grey: "#888888", gris: "#888888",
};

export const resolveSwatch = (name: string): string => {
  const key = name.trim().toLowerCase();
  if (COLOR_HEX[key]) return COLOR_HEX[key];
  for (const token of key.split(/[^a-zà-ÿ]+/)) {
    if (COLOR_HEX[token]) return COLOR_HEX[token];
  }
  return "#bbbbbb";
};
