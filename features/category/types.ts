import type { Ionicons } from "@expo/vector-icons";

/**
 * One node in the category tree returned by `GET /categories/tree`.
 *
 * - `depth: 0` → top-level (icon + color present, used for the home rail and
 *   the top pill row).
 * - `depth: 1` → subcategory chip directly under a top-level.
 * - `depth: 2` → leaf under a depth-1 group (collapsed in the UI; we OR-match
 *   its aliases against `Product.categories[]` when filtering).
 *
 * `aliases` always includes the canonical `name`. On leaves these are the
 * strings to OR-match against the backend's `?categories=` filter — the
 * server still does case-insensitive matching against `Product.categories`.
 *
 * `children` is pre-sorted by `order` asc.
 */
export type CategoryNode = {
  _id: string;
  name: string;
  slug: string;
  parentId: string | null;
  depth: 0 | 1 | 2;
  /** Ionicons glyph name. Only set on depth-0 nodes. */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Hex tint. Only set on depth-0 nodes. */
  color?: string;
  order: number;
  aliases: string[];
  children: CategoryNode[];
};

export type CategoryTreeResponse = {
  items: CategoryNode[];
};
