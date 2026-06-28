import type { EventPhase, MatchEvent } from "../types";

/** Combine "YYYY-MM-DD" + "HH:mm" (Tunisia UTC+1) into a UTC ms timestamp. */
export function toTimestamp(date: string, time: string): number {
  return new Date(`${date}T${time}:00+01:00`).getTime();
}

/** Build an ISO string from date + time fields (Tunisia UTC+1). */
export function toIso(date: string, time: string): string {
  return new Date(`${date}T${time}:00+01:00`).toISOString();
}

/** Resolve where the event currently sits in its lifecycle. */
export function eventPhase(event: MatchEvent, now = Date.now()): EventPhase {
  const start = toTimestamp(event.preMatchDate, event.preMatchTime);
  const end = toTimestamp(event.postMatchDate, event.postMatchTime);
  if (now < start) return "upcoming";
  if (now > end) return "ended";
  return "live";
}

/**
 * "3d 4h", "5h 12m", "47m" — compact human countdown to a future date+time.
 * Returns "Kicked off" once the target is in the past.
 */
export function formatCountdown(
  date: string,
  time: string,
  tr?: (k: string) => string,
  now = Date.now(),
): string {
  const target = toTimestamp(date, time);
  const diff = target - now;
  if (diff <= 0) return tr ? tr("events.kickedOff") : "Kicked off";

  const totalMinutes = Math.floor(diff / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

/** Friendly label for a competition enum. */
export function competitionLabel(c: MatchEvent["competition"]): string {
  switch (c) {
    case "ligue_1":
      return "Ligue 1";
    case "caf_cl":
      return "CAF Champions League";
    case "caf_cc":
      return "CAF Confederation Cup";
    case "coupe":
      return "Coupe de Tunisie";
    case "friendly":
      return "Friendly";
  }
}
