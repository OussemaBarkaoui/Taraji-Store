import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { collectionsApi } from "../api/collections.api";

export const collectionKeys = {
  all: ["collections"] as const,
  list: ["collections", "list"] as const,
  bySlug: (slug: string) => ["collections", "bySlug", slug] as const,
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
 * Active collections for the home rail and the detail screen's chip row.
 * Cached 5 min — admin edits are rare.
 */
export const useCollections = () =>
  useQuery({
    queryKey: collectionKeys.list,
    queryFn: () => collectionsApi.list(),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });

/**
 * One collection's full doc — used by `CollectionScreen` to render the hero
 * (image + description) above the product grid. Skipped when `slug` is empty.
 */
export const useCollection = (slug: string | undefined) =>
  useQuery({
    queryKey: collectionKeys.bySlug(slug ?? ""),
    queryFn: () => collectionsApi.bySlug(slug!),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
