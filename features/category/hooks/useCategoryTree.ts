import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { categoriesApi } from "../api/categories.api";

export const categoryKeys = {
  tree: ["categories", "tree"] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 3;
};

/**
 * Live category taxonomy. Cached 5 min — admin edits are rare and we don't
 * want to re-fetch on every screen mount. Retries up to 3× on 5xx.
 */
export const useCategoryTree = () =>
  useQuery({
    queryKey: categoryKeys.tree,
    queryFn: () => categoriesApi.getTree(),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
