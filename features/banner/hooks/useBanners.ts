import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { bannersApi } from "../api/banners.api";

export const bannersKey = ["banners"] as const;

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/** Public list of active banners. Long stale time — banners change rarely. */
export const useBanners = () =>
  useQuery({
    queryKey: bannersKey,
    queryFn: () => bannersApi.list(),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
