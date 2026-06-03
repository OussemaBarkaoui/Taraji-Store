import { apiClient } from "@/features/auth/api/client";
import type { LeaderboardEntry, MatchEvent } from "../types";

/**
 * Public event endpoints + the event-scoped leaderboard (which lives under
 * the loyalty controller: `GET /loyalty/leaderboard?period=event&eventId=`).
 *
 * `_skipErrorToast` everywhere — events are a non-critical home-screen
 * enhancement, a fetch failure shouldn't pop a toast.
 */
export const eventsApi = {
  list: async (): Promise<MatchEvent[]> => {
    const { data } = await apiClient.get<{ items: MatchEvent[] }>("/events", {
      _skipErrorToast: true,
    } as any);
    return data.items;
  },

  bySlug: async (slug: string): Promise<MatchEvent> => {
    const { data } = await apiClient.get<MatchEvent>(`/events/${slug}`, {
      _skipErrorToast: true,
    } as any);
    return data;
  },

  leaderboard: async (
    eventId: string,
    limit = 50,
  ): Promise<LeaderboardEntry[]> => {
    const { data } = await apiClient.get<LeaderboardEntry[]>(
      "/loyalty/leaderboard",
      {
        params: { period: "event", eventId, limit },
        _skipErrorToast: true,
      } as any,
    );
    return data;
  },
};
