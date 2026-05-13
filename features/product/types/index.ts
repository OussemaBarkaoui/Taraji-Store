export type ColorVariant = {
  heroImage: string;
  gallery: string[];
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
  stockLabel?: "In Stock" | "Sold Out" | "Limited";
  description: string;
  thumbnail: string;
  heroImage: string;
  gallery: string[];
  colorVariants?: Record<string, ColorVariant>;
  sizes: string[];
  categories: string[];
  collections: string[];

  // Backend-driven flags
  isCustomizable?: boolean;
  customizationFee?: number;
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
  /** Multi-value OR filter — sent as comma-separated. Backend matches if
   *  any of these values appears in product.categories. Used for top-level
   *  category groups that span multiple leaves. */
  categories?: string[];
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
};

export type ProductListResponse = {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
};
