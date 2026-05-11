import type { CategoryNode } from "../types";

/** Direct children (depth-1 chips) of a top-level node. */
export const subcategoryChips = (top: CategoryNode): CategoryNode[] =>
  top.children ?? [];

/**
 * All leaf-name aliases under a top-level group — the set we send as
 * `?categories=A,B,C` when the user picks a top-level pill with no
 * subcategory selected.
 */
export const allLeavesForTopLevel = (top: CategoryNode): string[] => {
  const out: string[] = [];
  const walk = (n: CategoryNode) => {
    if (!n.children || n.children.length === 0) {
      out.push(...(n.aliases ?? [n.name]));
    } else {
      n.children.forEach(walk);
    }
  };
  walk(top);
  return Array.from(new Set(out));
};

/**
 * All leaf-name aliases under any node. Used when the user taps a
 * subcategory chip — the chip may itself be a depth-1 group with leaves
 * underneath, or a single leaf with its own aliases.
 */
export const collectLeaves = (node: CategoryNode): string[] => {
  if (!node.children || node.children.length === 0) {
    return node.aliases ?? [node.name];
  }
  const out: string[] = [];
  node.children.forEach((c) => out.push(...collectLeaves(c)));
  return Array.from(new Set(out));
};

/** Depth-first lookup by id. Returns null if not found. */
export const findCategoryById = (
  items: CategoryNode[],
  id: string,
): CategoryNode | null => {
  for (const n of items) {
    if (n._id === id) return n;
    const found = findCategoryById(n.children ?? [], id);
    if (found) return found;
  }
  return null;
};

/** Find a top-level node by name (case-insensitive). Used when routing via /category/[label]. */
export const findTopLevelByName = (
  items: CategoryNode[],
  name: string,
): CategoryNode | null =>
  items.find((n) => n.name.toLowerCase() === name.toLowerCase()) ?? null;
