import { Ionicons } from "@expo/vector-icons";

/**
 * Category taxonomy for Taraji Store.
 *
 * 5 top-level groups, each with leaf subcategories. Some subcategories nest
 * one level deeper (e.g. Teamwear > Training > Pre Match & Training). The
 * frontend collapses anything below level 2 into a flat list of leaves —
 * the user picks a top-level group, then a single subcategory chip.
 *
 * Filtering: when a top-level is selected without a subcategory, we send
 * ALL of its leaf names to the backend as `categories=A,B,C` (OR-match).
 * When a subcategory is selected, we send just that one.
 *
 * Leaf names must match the strings stored in `Product.categories` exactly.
 */

export type CategoryNode = {
  name: string;
  /** Absent on top-level groups; only some sub-buckets nest further. */
  subcategories?: (CategoryNode | string)[];
};

export type TopLevelCategory = {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  /** Hex tint used for cards / pills when this group is active. */
  color: string;
  subcategories: (CategoryNode | string)[];
};

export const CATEGORY_TREE: TopLevelCategory[] = [
  {
    name: "Match Kits",
    icon: "shirt",
    color: "#9b1917",
    subcategories: [
      "Home Kits",
      "Away Kits",
      "Third Kits",
      "Fourth Kits",
      "Goalkeeper Kits",
      "National Team",
      "Home Handball Kits",
      "Away Handball Kits",
    ],
  },
  {
    name: "Teamwear",
    icon: "barbell",
    color: "#1e3a8a",
    subcategories: [
      {
        name: "Training",
        subcategories: ["Pre Match & Training"],
      },
      "Pre-Match",
      "Tracksuits",
      "Sport Sweatshirts",
      "Tank Tops",
    ],
  },
  {
    name: "Fashion",
    icon: "sparkles",
    color: "#FBBF24",
    subcategories: [
      "T-Shirts & Polos",
      "Jackets & Puffer Jackets",
      "Sweatshirts",
      "Pants & Shorts",
      "Jogging",
      "Underwear & Pyjamas",
      "Shirts",
      "Shoes",
      "Dresses",
      "Tank Tops",
    ],
  },
  {
    name: "Kids & Babies",
    icon: "happy",
    color: "#16a34a",
    subcategories: [
      {
        name: "Match Kits",
        subcategories: ["Match Kits", "Pre Match & Training", "Academy"],
      },
      "T-Shirts & Polos",
      "Jackets & Puffer Jackets",
      "Sweatshirts",
      "Pants & Shorts",
      {
        name: "Tracksuits & Jogging",
        subcategories: ["Jogging", "Tracksuits"],
      },
      "Underwear & Pyjamas",
      "Shoes",
      "Baby Clothing",
      "Baby Accessories",
      {
        name: "Kids Accessories",
        subcategories: ["Fashion Accessories", "Sport Accessories"],
      },
    ],
  },
  {
    name: "Accessories",
    icon: "bag-handle",
    color: "#7c3aed",
    subcategories: [
      "Bags",
      "Stadium",
      {
        name: "Fashion",
        subcategories: ["Fashion Accessories", "Underwear & Pyjamas"],
      },
      "Sport",
      "Decoration",
      "Gifts",
      "IT",
      "Books",
    ],
  },
];

// ── Helpers ──────────────────────────────────────────────────────

/**
 * DB-alias map. Some leaf names from the canonical taxonomy don't match
 * the strings stored in `Product.categories` exactly (the seed predates
 * the taxonomy spec). When the frontend sends a filter, it expands each
 * leaf through this map so an OR-match against any known variant works.
 *
 * Backend already does case-insensitive matching, so we only need entries
 * for *wording* differences (different words, hyphens vs spaces, etc.) —
 * not casing.
 */
const LEAF_ALIASES: Record<string, string[]> = {
  "Goalkeeper Kits": ["Goalkeeper Kits", "Goalkeeper"],
  "Pre Match & Training": [
    "Pre Match & Training",
    "Pre-Match & Training",
    "Pre-Match Training",
    "Training",
  ],
  "Jackets & Puffer Jackets": [
    "Jackets & Puffer Jackets",
    "Jackets & Coats",
  ],
};

/** Expand a leaf name through the alias map. */
const expandAliases = (name: string): string[] =>
  LEAF_ALIASES[name] ?? [name];

/** Flatten a subcategory entry to a UI label + the leaf-names to filter by. */
const expandSubcategory = (
  sub: CategoryNode | string,
): { label: string; leaves: string[] } => {
  if (typeof sub === "string") {
    return { label: sub, leaves: expandAliases(sub) };
  }
  return { label: sub.name, leaves: collectLeaves(sub) };
};

/** Walk a node and collect every terminal string (aliases expanded). */
export const collectLeaves = (node: CategoryNode | string): string[] => {
  if (typeof node === "string") return expandAliases(node);
  if (!node.subcategories || node.subcategories.length === 0) {
    return expandAliases(node.name);
  }
  return node.subcategories.flatMap(collectLeaves);
};

/** All leaves under a top-level group — used as the OR-match list. */
export const allLeavesForTopLevel = (top: TopLevelCategory): string[] =>
  top.subcategories.flatMap(collectLeaves);

/** Returns the second-tier chip list (label + leaves to filter by). */
export const subcategoryChips = (top: TopLevelCategory) =>
  top.subcategories.map(expandSubcategory);
