/**
 * Favorites — backed by `GET/POST/DELETE /favorites/*` endpoints.
 *
 * Public API (unchanged from the previous in-memory version, so the 11+
 * consumer files don't need any edits):
 *
 *   const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
 *
 * - `favorites`: array of `{ productId }` — currently favorited products
 * - `addFavorite(id)`: optimistic add, persists to backend
 * - `removeFavorite(id)`: optimistic remove, persists to backend
 * - `isFavorite(id)`: synchronous lookup against the cached list
 *
 * `<FavoritesProvider>` is a no-op now (React Query handles state). Kept
 * exported so existing app/_layout.tsx wiring doesn't break.
 */

import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { useAuthStore } from "@/features/auth/store/authStore";
import { favoritesApi, type FavoritesResponse } from "../api/favorites.api";

export interface FavoriteItem {
  productId: string;
}

export interface FavoritesContextType {
  favorites: FavoriteItem[];
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const favoritesKey = ["favorites"] as const;

// Provider is now just a passthrough. React Query owns the state.
export function FavoritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

export function useFavorites(): FavoritesContextType {
  const queryClient = useQueryClient();
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));

  const { data } = useQuery({
    queryKey: favoritesKey,
    queryFn: () => favoritesApi.list(),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });

  const productIds = data?.productIds ?? [];
  const favorites: FavoriteItem[] = productIds.map((productId) => ({
    productId,
  }));

  // ── Mutations with optimistic updates ─────────────────────────
  // Tapping the heart should feel instant. Optimistically update the cached
  // productIds, then reconcile with the server response. Roll back on error.
  const optimisticPatch = (
    next: (current: string[]) => string[],
  ): { previous: FavoritesResponse | undefined } => {
    queryClient.cancelQueries({ queryKey: favoritesKey });
    const previous =
      queryClient.getQueryData<FavoritesResponse>(favoritesKey);
    queryClient.setQueryData<FavoritesResponse>(favoritesKey, (cur) => ({
      productIds: next(cur?.productIds ?? []),
      products: cur?.products ?? [],
    }));
    return { previous };
  };

  const addMutation = useMutation({
    mutationFn: (productId: string) => favoritesApi.add(productId),
    onMutate: async (productId) =>
      optimisticPatch((cur) =>
        cur.includes(productId) ? cur : [productId, ...cur],
      ),
    onError: (_err, _id, ctx) => {
      if (ctx?.previous)
        queryClient.setQueryData(favoritesKey, ctx.previous);
    },
    onSettled: () => {
      // Refetch to pick up hydrated `products` for the newly added id.
      queryClient.invalidateQueries({ queryKey: favoritesKey });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => favoritesApi.remove(productId),
    onMutate: async (productId) =>
      optimisticPatch((cur) => cur.filter((id) => id !== productId)),
    onError: (_err, _id, ctx) => {
      if (ctx?.previous)
        queryClient.setQueryData(favoritesKey, ctx.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: favoritesKey });
    },
  });

  const addFavorite = (productId: string) => {
    if (!hasToken) return; // Silently no-op when logged out.
    addMutation.mutate(productId);
  };

  const removeFavorite = (productId: string) => {
    if (!hasToken) return;
    removeMutation.mutate(productId);
  };

  const isFavorite = (productId: string) =>
    productIds.includes(productId);

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
