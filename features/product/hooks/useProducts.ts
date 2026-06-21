import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { productsApi } from "../api/products.api";
import type { ProductFilters } from "@/features/product/types";

/** Page size for infinite product lists. Keeps each fetch + render cheap. */
export const PRODUCTS_PAGE_SIZE = 20;

export const productKeys = {
  all: ["products"] as const,
  list: (filters?: ProductFilters) =>
    ["products", "list", filters ?? {}] as const,
  byId: (id: string) => ["products", "byId", id] as const,
  byIds: (ids: string[]) =>
    ["products", "byIds", [...ids].sort().join(",")] as const,
  recommendations: (ids: string[]) =>
    ["products", "recommendations", [...ids].sort().join(",")] as const,
  categories: ["products", "categories"] as const,
  collections: ["products", "collections"] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/**
 * Paginated product list with filters. Public — works without auth.
 *
 * Pass `enabled: false` to hold the request until a dependency is ready
 * (e.g. waiting on the category tree before we know which leaves to send).
 * Never pass `limit: 0` — the backend rejects `limit < 1`.
 *
 * Common usage:
 *   const { data, isLoading } = useProducts({ category: "TRAINING" });
 *   const items = data?.items ?? [];
 */
export const useProducts = (
  filters?: ProductFilters,
  options?: { enabled?: boolean },
) =>
  useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productsApi.list(filters),
    enabled: options?.enabled ?? true,
    staleTime: 1000 * 60, // 60s — catalog doesn't change minute-to-minute
    retry: skipRetryOn4xx,
  });

/**
 * Paginated, virtualization-friendly product list. Fetches one page at a time
 * (`PRODUCTS_PAGE_SIZE`) and exposes `fetchNextPage` for infinite scroll, so a
 * catalogue of thousands never loads or renders all at once.
 *
 * Usage:
 *   const q = useInfiniteProducts({ categories });
 *   const products = q.data?.pages.flatMap((p) => p.items) ?? [];
 *   // FlatList onEndReached → q.hasNextPage && q.fetchNextPage()
 */
export const useInfiniteProducts = (
  filters?: ProductFilters,
  options?: { enabled?: boolean },
) =>
  useInfiniteQuery({
    queryKey: ["products", "infinite", filters ?? {}],
    queryFn: ({ pageParam }) =>
      productsApi.list({
        ...filters,
        limit: PRODUCTS_PAGE_SIZE,
        offset: pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const loaded = lastPage.offset + lastPage.items.length;
      return loaded < lastPage.total ? loaded : undefined;
    },
    enabled: options?.enabled ?? true,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });

/**
 * Single product by id. Used by ProductDetailScreen + CustomizeJerseyScreen.
 *
 * Stock can change between sessions, so the detail view must show fresh data:
 * `staleTime: 0` + `refetchOnMount: "always"` means every time the screen
 * mounts (i.e. the user opens the product) we refetch, picking up the latest
 * per-combo stock. Lists keep their 60s staleTime — they don't drive the
 * buy decision, the detail screen does.
 */
export const useProduct = (id: string | undefined) =>
  useQuery({
    queryKey: productKeys.byId(id ?? ""),
    queryFn: () => productsApi.byId(id!),
    enabled: Boolean(id),
    staleTime: 0,
    refetchOnMount: "always",
    retry: skipRetryOn4xx,
  });

/**
 * Batch product fetch by IDs. Used by Cart and Favorites — they store IDs and
 * need to hydrate to full Product objects.
 *
 * Returns an array preserving the order of `ids`. Missing products are dropped.
 */
export const useProductsByIds = (ids: string[]) =>
  useQuery({
    queryKey: productKeys.byIds(ids),
    queryFn: async () => {
      const items = await productsApi.byIds(ids);
      // Preserve caller-specified order (backend may return any order).
      const byId = new Map(items.map((p) => [p.id, p]));
      return ids.map((id) => byId.get(id)).filter(Boolean) as typeof items;
    },
    enabled: ids.length > 0,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });

/**
 * Cart upsell recommendations ("frequently bought together"). Pass the cart's
 * product ids; the server returns products to upsell, excluding those already
 * in the cart. Disabled when the cart is empty.
 */
export const useCartRecommendations = (productIds: string[]) =>
  useQuery({
    queryKey: productKeys.recommendations(productIds),
    queryFn: () => productsApi.recommendations(productIds, 6),
    enabled: productIds.length > 0,
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });

/** Distinct list of categories present in the catalog. */
export const useCategories = () =>
  useQuery({
    queryKey: productKeys.categories,
    queryFn: () => productsApi.categories(),
    // Categories change rarely — cache aggressively.
    staleTime: 1000 * 60 * 10,
    retry: skipRetryOn4xx,
  });

/** Distinct list of collections present in the catalog. */
export const useCollections = () =>
  useQuery({
    queryKey: productKeys.collections,
    queryFn: () => productsApi.collections(),
    staleTime: 1000 * 60 * 10,
    retry: skipRetryOn4xx,
  });
