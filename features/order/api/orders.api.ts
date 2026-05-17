import { apiClient } from "@/features/auth/api/client";
import type {
  CheckoutInput,
  Order,
  OrdersListResponse,
} from "../types";

/**
 * Checkout + order endpoints. All require auth.
 *
 * `checkout` is the one that matters today: it converts the current cart
 * into an order, snapshots line prices + coupon discount, clears the cart
 * server-side, and returns the created order. Payment is recorded as
 * `card` (no actual payment processor yet) or `cod`.
 */
export const ordersApi = {
  /** Place an order from the current cart. */
  checkout: async (input: CheckoutInput): Promise<Order> => {
    const { data } = await apiClient.post<Order>("/orders/checkout", input);
    return data;
  },

  /** Customer's own order history. */
  list: async (): Promise<Order[]> => {
    const { data } = await apiClient.get<OrdersListResponse>("/orders");
    return data.items;
  },

  /** One order by id. */
  byId: async (id: string): Promise<Order> => {
    const { data } = await apiClient.get<Order>(`/orders/${id}`);
    if (__DEV__) {
      console.log(
        "[order] GET /orders/:id → status:",
        (data as any)?.status,
        "| paymentStatus:",
        (data as any)?.paymentStatus,
        "| top-level keys:",
        Object.keys(data ?? {}),
      );
    }
    return data;
  },
};
