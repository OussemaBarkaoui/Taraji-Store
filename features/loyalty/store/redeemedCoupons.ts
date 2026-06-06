import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { RewardType } from "../types/loyalty";

/**
 * A locally-remembered coupon the user redeemed. This is a device-side safety
 * net so a redeemed code is NEVER lost (the success dialog used to be the only
 * place it appeared). The server (GET /loyalty/coupons) remains the source of
 * truth for used/expired status; the My Coupons screen merges the two.
 *
 * `userId` scopes coupons to the account that redeemed them, so a shared device
 * never shows one user's codes to another.
 */
export type RedeemedCoupon = {
  code: string;
  userId: string;
  title: string;
  type: RewardType;
  couponValue?: number;
  couponKind?: "fixed" | "percent";
  redeemedAt: string;
  expiresAt?: string;
};

type RedeemedCouponsState = {
  coupons: RedeemedCoupon[];
  add: (c: RedeemedCoupon) => void;
  remove: (code: string) => void;
};

export const useRedeemedCoupons = create<RedeemedCouponsState>()(
  persist(
    (set) => ({
      coupons: [],
      add: (c) =>
        set((s) =>
          s.coupons.some((x) => x.code === c.code)
            ? s
            : { coupons: [c, ...s.coupons] },
        ),
      remove: (code) =>
        set((s) => ({ coupons: s.coupons.filter((x) => x.code !== code) })),
    }),
    {
      name: "taraji-redeemed-coupons",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
