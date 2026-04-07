import { Ionicons } from "@expo/vector-icons";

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
