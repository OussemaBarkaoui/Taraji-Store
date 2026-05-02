export type LoyaltyPeriod = "all-time" | "monthly" | "weekly";

export type LoyaltyReason =
  | "order_delivered"
  | "order_refunded"
  | "signup_bonus"
  | "admin_adjustment";

export interface LoyaltyMe {
  balance: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
}

export interface LoyaltyTransaction {
  _id: string;
  userId: string;
  points: number;
  reason: LoyaltyReason;
  orderId?: string;
  note?: string;
  createdAt: string;
}

export interface LeaderboardApiEntry {
  rank: number;
  userId: string;
  firstName: string;
  lastNameInitial: string;
  points: number;
  isCurrentUser: boolean;
}

export interface MyRank {
  rank: number | null;
  points: number;
  totalUsers: number;
}
