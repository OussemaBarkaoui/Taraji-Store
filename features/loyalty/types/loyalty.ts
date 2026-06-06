export type LoyaltyPeriod = "all-time" | "monthly" | "weekly";

export type LoyaltyReason =
  | "order_delivered"
  | "order_refunded"
  | "signup_bonus"
  | "admin_adjustment"
  | "reward_redemption";

export interface LoyaltyMe {
  balance: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
  seasonEarned: number;
  seasonRevoked: number;
}

export interface Season {
  name: string;
  startsAt: string;
  endsAt: string;
  daysRemaining: number;
  isActive: boolean;
  prizeDescription: string;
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
  pointsToNextRank: number | null;
  nextRankFirstName: string | null;
  nextRankLastNameInitial: string | null;
}

/** A reward a user can redeem their points balance for. */
export type RewardType = "coupon" | "free_shipping" | "gift";

export interface Reward {
  id: string;
  title: string;
  description: string;
  /** Points needed to redeem this reward. */
  pointsCost: number;
  type: RewardType;
  /** For coupon rewards: discount amount (TND for "fixed", % for "percent"). */
  couponValue?: number;
  couponKind?: "fixed" | "percent";
  imageUrl?: string;
  /** Server may flag a reward as temporarily unavailable / out of stock. */
  available?: boolean;
}

/** Result of POST /loyalty/redeem — points are deducted, a coupon is issued. */
export interface RedeemResult {
  /** Coupon code the user applies in the cart (existing coupon system). */
  couponCode: string;
  reward: Reward;
  /** Spendable balance after the redemption. */
  newBalance: number;
}

export type CouponStatus = "active" | "used" | "expired" | "revoked";

/**
 * A coupon the current user owns (from GET /loyalty/coupons). Field names match
 * the live backend payload. `value`/`kind` are always the current coupon-doc
 * values (not frozen-at-redeem-time), so a corrected reward shows the fixed
 * value. The endpoint never omits coupons — it returns used/expired/revoked
 * ones with their status so the FE can act on them.
 */
export interface UserCoupon {
  code: string;
  title?: string;
  status: CouponStatus;
  value?: number;
  kind?: "fixed" | "percent" | string;
  minSubtotal?: number;
  maxDiscount?: number | null;
  expiresAt?: string;
  redeemedAt?: string;
  pointsCost?: number;
}
