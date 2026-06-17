import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { promosApi } from "../api/promos.api";

export const promosKey = ["promos"] as const;

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/** Public list of active promo cards. Long stale time — promos change rarely. */
export const usePromos = () =>
  useQuery({
    queryKey: promosKey,
    queryFn: () => promosApi.list(),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
