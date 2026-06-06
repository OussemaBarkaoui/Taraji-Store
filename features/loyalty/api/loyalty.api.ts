import { apiClient } from "@/features/auth/api/client";
import type {
  LeaderboardApiEntry,
  LoyaltyMe,
  LoyaltyPeriod,
  LoyaltyTransaction,
  MyRank,
  RedeemResult,
  Reward,
  Season,
  UserCoupon,
} from "../types/loyalty";

export const loyaltyApi = {
  me: async () => {
    const { data } = await apiClient.get<LoyaltyMe>("/loyalty/me", {
      _skipErrorToast: true,
    } as any);
    return data;
  },

  history: async () => {
    const { data } = await apiClient.get<LoyaltyTransaction[]>(
      "/loyalty/history",
      { _skipErrorToast: true } as any,
    );
    return data;
  },

  leaderboard: async (period: LoyaltyPeriod, limit = 50) => {
    const { data } = await apiClient.get<LeaderboardApiEntry[]>(
      "/loyalty/leaderboard",
      {
        params: { period, limit },
        _skipErrorToast: true,
      } as any,
    );
    return data;
  },

  myRank: async (period: LoyaltyPeriod) => {
    const { data } = await apiClient.get<MyRank>("/loyalty/leaderboard/me", {
      params: { period },
      _skipErrorToast: true,
    } as any);
    return data;
  },

  season: async () => {
    const { data } = await apiClient.get<Season>("/loyalty/season", {
      _skipErrorToast: true,
    } as any);
    return data;
  },

  /** Catalog of rewards the user can redeem points for. */
  rewards: async () => {
    const { data } = await apiClient.get<{ items: Reward[] }>(
      "/loyalty/rewards",
      { _skipErrorToast: true } as any,
    );
    return data.items;
  },

  /**
   * Redeem a reward. The server deducts the points and issues a coupon code.
   * `_skipErrorToast` so the screen can show specific messages (e.g. not
   * enough points = 422, reward unavailable = 409).
   */
  redeem: async (rewardId: string) => {
    const { data } = await apiClient.post<RedeemResult>(
      "/loyalty/redeem",
      { rewardId },
      { _skipErrorToast: true } as any,
    );
    return data;
  },

  /** Coupons owned by the current user (active / used / expired). */
  myCoupons: async () => {
    const { data } = await apiClient.get<{ items: UserCoupon[] }>(
      "/loyalty/coupons",
      { _skipErrorToast: true } as any,
    );
    return data.items;
  },
};
