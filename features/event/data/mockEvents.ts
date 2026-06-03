import type { MatchEvent } from "../types";

/**
 * Mock events used while we build the UI. Two scenarios baked in:
 *   - DERBY_LIVE  → an event currently in its event window (kickoff in a
 *                   few days). Used to render the home banner + detail screen
 *                   in the "live" state.
 *   - CAF_PAST    → an event that already ended, with a frozen finalRanking.
 *                   Used to verify the post-event UI.
 *
 * Once the backend ships, this file gets deleted and the hook calls
 * `eventsApi.list()` instead — UI shape stays identical.
 */

const DERBY_LIVE: MatchEvent = {
  _id: "evt_derby_2026_q4",
  slug: "derby-q4-2026",
  name: "Derby Q4 2026",
  opponent: "Club Africain",
  competition: "ligue_1",
  preMatchDate: "2026-05-30",
  preMatchTime: "10:00",
  kickoffDate: "2026-06-04",
  kickoffTime: "19:00",
  postMatchDate: "2026-06-05",
  postMatchTime: "23:00",
  pointsMultiplier: 2,
  prizeDescription:
    "Top 3 win a signed jersey + free shipping on their next order. Top 10 win a TARAJI10 discount code.",
  collectionSlug: "afro-collection",
  isActive: true,
};

const CAF_PAST: MatchEvent = {
  _id: "evt_caf_qf_2026",
  slug: "caf-qf-2026",
  name: "CAF Champions League — Quarterfinal",
  opponent: "Al Ahly",
  competition: "caf_cl",
  preMatchDate: "2026-05-18",
  preMatchTime: "10:00",
  kickoffDate: "2026-05-22",
  kickoffTime: "20:00",
  postMatchDate: "2026-05-23",
  postMatchTime: "22:00",
  pointsMultiplier: 3,
  prizeDescription: "Top 5 win an exclusive CAF-branded scarf.",
  finalRanking: [
    {
      rank: 1,
      userId: "u1",
      firstName: "Ahmed",
      lastNameInitial: "K.",
      points: 1280,
      isCurrentUser: false,
    },
    {
      rank: 2,
      userId: "u2",
      firstName: "Oussema",
      lastNameInitial: "B.",
      points: 980,
      isCurrentUser: true,
    },
    {
      rank: 3,
      userId: "u3",
      firstName: "Mohamed",
      lastNameInitial: "S.",
      points: 875,
      isCurrentUser: false,
    },
    {
      rank: 4,
      userId: "u4",
      firstName: "Sami",
      lastNameInitial: "T.",
      points: 720,
      isCurrentUser: false,
    },
    {
      rank: 5,
      userId: "u5",
      firstName: "Karim",
      lastNameInitial: "Z.",
      points: 690,
      isCurrentUser: false,
    },
  ],
  isActive: false,
};

export const MOCK_EVENTS: MatchEvent[] = [DERBY_LIVE, CAF_PAST];

/** Mock event leaderboard for the live event. Mirrors backend response shape. */
export const MOCK_LIVE_LEADERBOARD = [
  {
    rank: 1,
    userId: "u1",
    firstName: "Ahmed",
    lastNameInitial: "K.",
    points: 420,
    isCurrentUser: false,
  },
  {
    rank: 2,
    userId: "u2",
    firstName: "Mohamed",
    lastNameInitial: "S.",
    points: 310,
    isCurrentUser: false,
  },
  {
    rank: 3,
    userId: "u3",
    firstName: "Karim",
    lastNameInitial: "Z.",
    points: 285,
    isCurrentUser: false,
  },
  {
    rank: 4,
    userId: "u4",
    firstName: "Sami",
    lastNameInitial: "T.",
    points: 240,
    isCurrentUser: false,
  },
  {
    rank: 5,
    userId: "u5",
    firstName: "Walid",
    lastNameInitial: "G.",
    points: 195,
    isCurrentUser: false,
  },
  {
    rank: 14,
    userId: "me",
    firstName: "Oussema",
    lastNameInitial: "B.",
    points: 95,
    isCurrentUser: true,
  },
];
