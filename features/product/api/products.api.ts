import { apiClient } from "@/features/auth/api/client";
import type {
  Product,
  ProductFilters,
  ProductListResponse,
  RecommendedProduct,
} from "@/features/product/types";

type RawProduct = Omit<Product, "id"> & {
  _id: string;
  // Old shape may include both for transition periods — accept either.
  id?: string;
};

const mapProduct = (raw: RawProduct): Product => {
  const { _id, id, ...rest } = raw;
  return { ...rest, id: id ?? _id };
};

const buildParams = (filters: ProductFilters | undefined) => {
  if (!filters) return {};
  const params: Record<string, unknown> = {};

  if (filters.q !== undefined) params.q = filters.q;
  if (filters.category !== undefined) params.category = filters.category;
  if (filters.categories && filters.categories.length > 0) {
    params.categories = filters.categories.join(",");
    // Only send the mode when AND is requested; backend defaults to "or".
    if (filters.categoriesMode === "and") {
      params.categoriesMode = "and";
    }
    if (__DEV__) {
      console.log(
        "[products] categories filter:",
        params.categories,
        "mode:",
        filters.categoriesMode ?? "or",
      );
    }
  }
  if (filters.collection !== undefined) params.collection = filters.collection;
  if (filters.priceMin !== undefined) params.priceMin = filters.priceMin;
  if (filters.priceMax !== undefined) params.priceMax = filters.priceMax;
  if (filters.sort !== undefined) params.sort = filters.sort;
  if (filters.limit !== undefined) params.limit = filters.limit;
  if (filters.offset !== undefined) params.offset = filters.offset;
  if (filters.limitedEdition) params.limitedEdition = true;
  if (filters.discounted) params.discounted = true;

  // Comma-separated IDs as documented in the backend contract.
  if (filters.ids && filters.ids.length > 0) {
    params.ids = filters.ids.join(",");
  }

  return params;
};

export const productsApi = {
  list: async (
    filters?: ProductFilters,
  ): Promise<ProductListResponse> => {
    const { data } = await apiClient.get<{
      items: RawProduct[];
      total: number;
      limit: number;
      offset: number;
    }>("/products", {
      params: buildParams(filters),
      _skipErrorToast: true,
    } as any);

    return {
      items: data.items.map(mapProduct),
      total: data.total,
      limit: data.limit,
      offset: data.offset,
    };
  },

  byId: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get<RawProduct>(`/products/${id}`, {
      _skipErrorToast: true,
    } as any);
    return mapProduct(data);
  },

  byIds: async (ids: string[]): Promise<Product[]> => {
    if (ids.length === 0) return [];
    const { data } = await apiClient.get<{
      items: RawProduct[];
      total: number;
      limit: number;
      offset: number;
    }>("/products", {
      params: { ids: ids.join(","), limit: 200 },
      _skipErrorToast: true,
    } as any);
    return data.items.map(mapProduct);
  },

  /**
   * Cart upsell recommendations — "frequently bought together" computed from
   * order history (with a best-sellers fallback). Pass the cart's product ids;
   * the server excludes them and returns products to upsell.
   */
  recommendations: async (
    productIds: string[],
    limit = 6,
  ): Promise<RecommendedProduct[]> => {
    if (productIds.length === 0) return [];
    const { data } = await apiClient.get<{
      items: (RawProduct & { coPurchasePct?: number })[];
    }>("/products/recommendations", {
      params: { ids: productIds.join(","), limit },
      _skipErrorToast: true,
    } as any);
    // Map _id → id like every other endpoint; keep the optional coPurchasePct.
    return data.items.map((raw) => ({
      ...mapProduct(raw),
      coPurchasePct: raw.coPurchasePct,
    }));
  },

  categories: async (): Promise<string[]> => {
    const { data } = await apiClient.get<{ items: string[] }>(
      "/products/categories",
      { _skipErrorToast: true } as any,
    );
    return data.items;
  },

  collections: async (): Promise<string[]> => {
    const { data } = await apiClient.get<{ items: string[] }>(
      "/products/collections",
      { _skipErrorToast: true } as any,
    );
    return data.items;
  },
};
