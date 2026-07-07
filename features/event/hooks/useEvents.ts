import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { eventsApi } from "../api/events.api";
import { eventPhase } from "../lib/phase";
import type { LeaderboardEntry, MatchEvent } from "../types";

export const eventKeys = {
  all: ["events"] as const,
  list: ["events", "list"] as const,
  bySlug: (slug: string) => ["events", "bySlug", slug] as const,
  leaderboard: (eventId: string) =>
    ["events", "leaderboard", eventId] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/** All active events. Cached 5 min — events change rarely. */
export function useEvents() {
  return useQuery({
    queryKey: eventKeys.list,
    queryFn: () => eventsApi.list(),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
}

/**
 * The currently-live event (banner candidate) or null. Derived client-side
 * from the list so the home banner shows/hides the moment the window opens
 * without a separate request.
 */
export function useActiveEvent(): MatchEvent | null {
  const { data } = useEvents();

  // The phase depends on the wall clock, not just on the data: an event
  // cached as "upcoming" must flip to "live" the moment preMatchTime passes,
  // without waiting for a refetch or re-render. Tick every 30s so the memo
  // re-evaluates the window boundaries.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  return useMemo(() => {
    if (!data) return null;
    return data.find((e) => e.isActive && eventPhase(e, now) === "live") ?? null;
  }, [data, now]);
}

/** One event by slug — full doc incl. finalRanking if finalized. */
export function useEvent(slug: string | undefined) {
  return useQuery({
    queryKey: eventKeys.bySlug(slug ?? ""),
    queryFn: () => eventsApi.bySlug(slug!),
    enabled: Boolean(slug),
    staleTime: 1000 * 60 * 5,
    retry: skipRetryOn4xx,
  });
}

/**
 * Event-window leaderboard. Needs the event's `_id` — call after the event
 * doc resolves. If the event is finalized the backend returns the frozen
 * snapshot; otherwise it's a live aggregation.
 */
export function useEventLeaderboard(eventId: string | undefined) {
  return useQuery<LeaderboardEntry[]>({
    queryKey: eventKeys.leaderboard(eventId ?? ""),
    queryFn: () => eventsApi.leaderboard(eventId!),
    enabled: Boolean(eventId),
    staleTime: 1000 * 30,
    retry: skipRetryOn4xx,
  });
}
