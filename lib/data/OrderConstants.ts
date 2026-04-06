import { Ionicons } from "@expo/vector-icons";

// ── Design tokens
export const COLORS = {
  BG: "#f5f5f5",
  HEADER: "#111",
  GOLD: "#f9b418",
  GOLD_BG: "#fff8e7",
  RED: "#C8102E",
  DARK_RED: "#9b1917",
  WHITE: "#ffffff",
  SILVER: "#B8C0CC",
  BRONZE: "#C87C4A",
  TEXT: "#1a1a1a",
  MUTED: "#aaa",
};

// ── Types
export type Transaction = {
  id: string;
  title: string;
  description: string;
  amount: number;
  date: string;
  type: "credit" | "debit";
  icon: keyof typeof Ionicons.glyphMap;
};

export type LeaderboardEntry = {
  rank: number;
  name: string;
  initials: string;
  points: number;
  badge?: "gold" | "silver" | "bronze";
  isCurrentUser?: boolean;
  trend: "up" | "down" | "same";
};

// ── Mock Data
export const TRANSACTIONS: Transaction[] = [
  { id: "1", title: "Order #TST-4821", description: "Champions League Jersey", amount: -149.9, date: "Mar 6", type: "debit", icon: "shirt-outline" },
  { id: "2", title: "Order #TST-4810", description: "Training Gear Bundle", amount: -89.5, date: "Mar 4", type: "debit", icon: "shirt-outline" },
  { id: "3", title: "Refund #TST-4805", description: "Return - Goalkeeper Kit", amount: 179.0, date: "Mar 2", type: "credit", icon: "arrow-undo-outline" },
  { id: "4", title: "Order #TST-4799", description: "Retro Scarf", amount: -59.9, date: "Feb 28", type: "debit", icon: "shirt-outline" },
  { id: "5", title: "Order #TST-4788", description: "Accessories Pack", amount: -45.0, date: "Feb 25", type: "debit", icon: "bag-outline" },
  { id: "6", title: "Order #TST-4765", description: "Matchday Hoodie", amount: -179.0, date: "Feb 20", type: "debit", icon: "shirt-outline" },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: "Ahmed Ben Ali", initials: "AB", points: 5240, badge: "gold", trend: "same" },
  { rank: 2, name: "Fatima Zahra", initials: "FZ", points: 4890, badge: "silver", trend: "up" },
  { rank: 3, name: "Mohamed Khouaja", initials: "MK", points: 4650, badge: "bronze", trend: "down" },
  { rank: 4, name: "Leila Hassan", initials: "LH", points: 3920, trend: "up" },
  { rank: 5, name: "Karim Mkhallef", initials: "KM", points: 3200, trend: "same" },
  { rank: 287, name: "Oussema Barkaoui", initials: "OB", points: 2450, isCurrentUser: true, trend: "up" },
];

export const CART_ITEMS_COUNT = 4;
