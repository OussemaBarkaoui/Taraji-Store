import { apiClient } from "@/features/auth/api/client";
import type {
  LeaderboardApiEntry,
  LoyaltyMe,
  LoyaltyPeriod,
  LoyaltyTransaction,
  MyRank,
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
};
