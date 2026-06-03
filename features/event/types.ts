/**
 * Match events — admin-managed time windows around big real-world matches
 * (Derby, CAF Champions League, Coupe de Tunisie). While an event is live,
 * every loyalty-point-earning action gets `pointsMultiplier`-ed, a sub-
 * leaderboard ranks fans by event-window points, and a curated collection
 * is promoted on the home screen.
 *
 * NOTE: this is the mobile-side type. Backend will mirror this exactly when
 * the API is built — the mock hook returns data of the same shape so the
 * UI stays identical when we flip to live data.
 */

export type Competition =
  | "ligue_1"
  | "caf_cl"
  | "caf_cc"
  | "coupe"
  | "friendly";

export interface MatchEvent {
  _id: string;
  slug: string;
  name: string;
  opponent: string;
  competition: Competition;

  /** Date portion — banner appears + 2× points kicks in. Format: "YYYY-MM-DD" */
  preMatchDate: string;
  /** Time portion (Tunisia, UTC+1). Format: "HH:mm" */
  preMatchTime: string;

  /** Date portion — when the ball is actually kicked. Format: "YYYY-MM-DD" */
  kickoffDate: string;
  /** Time portion (Tunisia, UTC+1). Format: "HH:mm" */
  kickoffTime: string;

  /** Date portion — event closes, leaderboard frozen. Format: "YYYY-MM-DD" */
  postMatchDate: string;
  /** Time portion (Tunisia, UTC+1). Format: "HH:mm" */
  postMatchTime: string;

  pointsMultiplier: number;

  /** Optional pinned collection — shows up in a horizontal rail on the
   *  event detail screen. */
  collectionSlug?: string;

  /** Free-text prize description, fulfilled offline by the team. */
  prizeDescription: string;

  /** Top users at post-match end — populated by the backend after the
   *  event freezes. Empty while the event is still live. */
  finalRanking?: LeaderboardEntry[];

  isActive: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  firstName: string;
  lastNameInitial: string;
  points: number;
  isCurrentUser: boolean;
}

/** Where the event sits in its lifecycle, derived from the three Dates. */
export type EventPhase = "upcoming" | "live" | "ended";
