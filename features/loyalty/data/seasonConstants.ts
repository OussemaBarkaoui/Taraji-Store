
export const SEASON_END_DATE = new Date("2026-06-30T23:59:59Z");

export const SEASON_NAME = "2025/2026 Season";

export const daysUntilSeasonEnd = (now: Date = new Date()): number => {
  const diffMs = SEASON_END_DATE.getTime() - now.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
};
