export type ColorVariant = {
  heroImage: string;
  gallery: string[];
};

/**
 * Per-combination stock, server-provided. One entry per (color, size) pair.
 * `color` is "Default" for products with no colorVariants.
 * `quantity === 0` means that specific combo is unavailable.
 */
export type StockEntry = {
  color: string;
  size: string;
  quantity: number;
};

export type Product = {
  /**
   * Frontend uses `id` everywhere. Backend stores it as `_id` (string),
   * but the API layer aliases it on the way in so consumers never see `_id`.
   */
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  currency: string;
  sku: string;
  badge?: string;
  /** Server-derived from `stock` totals. Never compute on the client. */
  stockLabel?: "In Stock" | "Sold Out" | "Limited";
  /**
   * Per-combo stock. NEW. Optional so products from older responses still
   * compile — when absent, the UI falls back to legacy behavior (no per-combo
   * disabling, badge driven by stockLabel only).
   */
  stock?: StockEntry[];
  description: string;
  thumbnail: string;
  heroImage: string;
  gallery: string[];
  colorVariants?: Record<string, ColorVariant>;
  /**
   * Lightweight colour names for list cards. Present in the slim list payload
   * (the heavy `colorVariants` with galleries is detail-only). Use
   * `productColors()` to read either shape.
   */
  colors?: string[];
  sizes: string[];
  categories: string[];
  collections: string[];

  // Backend-driven flags
  isCustomizable?: boolean;
  customizationFee?: number;
  /** Admin-curated merchandising flags (drive the promo screens + badges). */
  isLimitedEdition?: boolean;
  isDiscounted?: boolean;
};

/**
 * A product returned by the cart recommendations endpoint. Same shape as
 * Product, with an optional co-purchase percentage ("X% also bought") computed
 * server-side from real order history.
 */
export type RecommendedProduct = Product & {
  coPurchasePct?: number;
};

export type ProductSort =
  | "price_asc"
  | "price_desc"
  | "newest"
  | "popular"
  | "best_sellers";

export type ProductFilters = {
  q?: string;
  category?: string;
  /** Multi-value category filter — sent as comma-separated names. Matching is
   *  controlled by `categoriesMode`:
   *   - "or"  (default): product matches if it carries ANY of these names.
   *   - "and": product must carry ALL of these names (backend `$all`).
   *  Use "and" with [topLevel, subName] to disambiguate leaf names shared
   *  across top-levels (e.g. "T-Shirts & Polos" under both Fashion and Kids). */
  categories?: string[];
  /** How `categories` is matched. Defaults to "or" on the backend. */
  categoriesMode?: "or" | "and";
  /**
   * Filter by a curated Collection (resolved by name or slug on the backend,
   * then `_id` matched against `Collection.productIds`).
   *
   * Not for the Kids segment — that's a category filter now, not a
   * collection. See `ForKids.tsx` / `ForKidsFullScreen.tsx`.
   */
  collection?: string;
  priceMin?: number;
  priceMax?: number;
  /**
   * "newest" → New Arrivals section.
   * "best_sellers" (alias "popular") → derived from order data, server-side cached 15 min.
   */
  sort?: ProductSort;
  ids?: string[];
  limit?: number;
  offset?: number;
  /** Admin-curated flag — only products marked as limited edition. */
  limitedEdition?: boolean;
  /** Admin-curated flag — only products currently on discount. */
  discounted?: boolean;
};

export type ProductListResponse = {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
};
