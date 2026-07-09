
export const SEASON_END_DATE = new Date("2026-06-30T23:59:59Z");

export const SEASON_NAME = "2025/2026 Season";

// Must match the backend REDEMPTION_GRACE_DAYS: redemption stays open for this
// many days after a season's endsAt, spending the ended season's balance.
export const REDEMPTION_GRACE_DAYS = 7;

export const daysUntilSeasonEnd = (now: Date = new Date()): number => {
  const diffMs = SEASON_END_DATE.getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
};

export type SeasonStatus = "active" | "grace" | "closed";

/**
 * Derive the redemption state from a season doc.
 *  - active: season live, redeeming open normally
 *  - grace: season ended but within the 7-day grace — redeeming still open on
 *    the ended season's balance
 *  - closed: past grace (or no season) — store shut until next kickoff
 */
export const seasonStatus = (
  season: { isActive: boolean; endsAt: string } | null | undefined,
  now: Date = new Date(),
): SeasonStatus => {
  if (!season) return "closed";
  if (season.isActive) return "active";
  const end = new Date(season.endsAt).getTime();
  const graceEnd = end + REDEMPTION_GRACE_DAYS * 24 * 60 * 60 * 1000;
  return now.getTime() <= graceEnd ? "grace" : "closed";
};

/** Days left in the grace window (0 if not in grace). */
export const graceDaysRemaining = (
  season: { endsAt: string } | null | undefined,
  now: Date = new Date(),
): number => {
  if (!season) return 0;
  const graceEnd =
    new Date(season.endsAt).getTime() +
    REDEMPTION_GRACE_DAYS * 24 * 60 * 60 * 1000;
  const diff = graceEnd - now.getTime();
  return diff <= 0 ? 0 : Math.ceil(diff / (1000 * 60 * 60 * 24));
};
