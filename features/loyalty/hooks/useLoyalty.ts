import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { ApiError } from "@/features/auth/api/client";
import { useAuthStore } from "@/features/auth/store/authStore";
import { loyaltyApi } from "../api/loyalty.api";
import type { LoyaltyPeriod } from "../types/loyalty";

export const loyaltyKeys = {
  me: ["loyalty", "me"] as const,
  history: ["loyalty", "history"] as const,
  leaderboard: (period: LoyaltyPeriod, limit: number) =>
    ["loyalty", "leaderboard", period, limit] as const,
  myRank: (period: LoyaltyPeriod) => ["loyalty", "rank", period] as const,
  season: ["loyalty", "season"] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (
      error.status &&
      error.status >= 400 &&
      error.status < 500
    ) {
      return false;
    }
  }
  return failureCount < 1;
};

export const useLoyaltyMe = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.me,
    queryFn: () => loyaltyApi.me(),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });
};

export const useLoyaltyHistory = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.history,
    queryFn: () => loyaltyApi.history(),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });
};

export const useLeaderboard = (period: LoyaltyPeriod, limit = 50) => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.leaderboard(period, limit),
    queryFn: () => loyaltyApi.leaderboard(period, limit),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });
};

export const useMyRank = (period: LoyaltyPeriod) => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.myRank(period),
    queryFn: () => loyaltyApi.myRank(period),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });
};

export const useSeason = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.season,
    queryFn: () => loyaltyApi.season(),
    enabled: hasToken,
    // Season info changes once per ~3 months — long stale time is fine.
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
};

/** Returns a function that invalidates all loyalty-related queries. */
export const useRefreshAllLoyalty = () => {
  const queryClient = useQueryClient();
  return useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["loyalty"] }),
    ]);
  }, [queryClient]);
};
