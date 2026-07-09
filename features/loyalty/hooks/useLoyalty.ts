import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback } from "react";
import { ApiError } from "@/features/auth/api/client";
import { useAuthStore } from "@/features/auth/store/authStore";
import { cartKey } from "@/features/cart/context/CartContext";
import { loyaltyApi } from "../api/loyalty.api";
import type { LoyaltyPeriod } from "../types/loyalty";

export const loyaltyKeys = {
  me: ["loyalty", "me"] as const,
  history: ["loyalty", "history"] as const,
  leaderboard: (period: LoyaltyPeriod, limit: number) =>
    ["loyalty", "leaderboard", period, limit] as const,
  myRank: (period: LoyaltyPeriod) => ["loyalty", "rank", period] as const,
  season: ["loyalty", "season"] as const,
  rewards: ["loyalty", "rewards"] as const,
  coupons: ["loyalty", "coupons"] as const,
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
    // Season rarely changes, but when it DOES (season rollover) the whole
    // Rewards experience pivots — a stale season shows the wrong name /
    // "0d LEFT" / closed state. Correctness beats caching here: always
    // re-pull when the tab mounts or the app returns to the foreground,
    // overriding the app-wide staleTime + refetchOnWindowFocus:false.
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    retry: skipRetryOn4xx,
  });
};

/** Catalog of rewards the user can redeem their points for. */
export const useRewards = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.rewards,
    queryFn: () => loyaltyApi.rewards(),
    enabled: hasToken,
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
};

/**
 * Redeem a reward for points. On success the server has deducted the points
 * and issued a coupon, so we refresh the points balance, the history, the
 * user's coupons, and the cart (in case the coupon affects it).
 */
export const useRedeemReward = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (rewardId: string) => loyaltyApi.redeem(rewardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: loyaltyKeys.me });
      queryClient.invalidateQueries({ queryKey: loyaltyKeys.history });
      queryClient.invalidateQueries({ queryKey: loyaltyKeys.rewards });
      queryClient.invalidateQueries({ queryKey: loyaltyKeys.coupons });
      queryClient.invalidateQueries({ queryKey: cartKey });
    },
  });
};

/** The current user's coupons (redeemed rewards). */
export const useMyCoupons = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: loyaltyKeys.coupons,
    queryFn: () => loyaltyApi.myCoupons(),
    enabled: hasToken,
    staleTime: 1000 * 30,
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
