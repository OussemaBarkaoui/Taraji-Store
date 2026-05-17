import { apiClient } from "@/features/auth/api/client";
import type { AddItemInput, ServerCart } from "../types";

/**
 * Thin layer over the `/cart` endpoints. All mutations return the full
 * server cart so the caller can swap it into the React Query cache without
 * a follow-up GET.
 *
 * Coupon-apply uses `_skipErrorToast` so the parent screen can show the
 * server's validation message inline instead of a generic toast.
 */
export const cartApi = {
  get: async (): Promise<ServerCart> => {
    const { data } = await apiClient.get<ServerCart>("/cart");
    if (__DEV__ && data.items?.some((i: any) => !i.lineId)) {
      // Surface missing lineId in dev so the field-name mismatch is obvious.
      console.warn(
        "[cart] line missing lineId — first item keys:",
        Object.keys((data.items as any[])[0] ?? {}),
        "first item:",
        data.items[0],
      );
    }
    return data;
  },

  addItem: async (input: AddItemInput): Promise<ServerCart> => {
    if (__DEV__) {
      console.log("[cart] POST /cart/items body:", JSON.stringify(input));
    }
    const { data } = await apiClient.post<ServerCart>("/cart/items", input);
    if (__DEV__ && input.isCustom) {
      const added = data.items[data.items.length - 1];
      console.log(
        "[cart] server returned customization:",
        added?.customization,
      );
    }
    return data;
  },

  updateItem: async (
    lineId: string,
    quantity: number,
  ): Promise<ServerCart> => {
    const { data } = await apiClient.patch<ServerCart>(
      `/cart/items/${lineId}`,
      { quantity },
    );
    return data;
  },

  removeItem: async (lineId: string): Promise<ServerCart> => {
    const { data } = await apiClient.delete<ServerCart>(
      `/cart/items/${lineId}`,
    );
    return data;
  },

  clear: async (): Promise<ServerCart> => {
    const { data } = await apiClient.delete<ServerCart>("/cart");
    return data;
  },

  applyCoupon: async (code: string): Promise<ServerCart> => {
    const { data } = await apiClient.post<ServerCart>(
      "/cart/coupon",
      { code },
      { _skipErrorToast: true } as any,
    );
    return data;
  },

  removeCoupon: async (): Promise<ServerCart> => {
    const { data } = await apiClient.delete<ServerCart>("/cart/coupon");
    return data;
  },
};
