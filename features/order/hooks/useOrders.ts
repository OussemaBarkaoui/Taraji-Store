import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { cartKey } from "@/features/cart/context/CartContext";
import { ordersApi } from "../api/orders.api";
import type { CheckoutInput, Order } from "../types";

export const orderKeys = {
  all: ["orders"] as const,
  list: ["orders", "list"] as const,
  byId: (id: string) => ["orders", "byId", id] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/** Current user's order history. */
export const useOrders = () =>
  useQuery({
    queryKey: orderKeys.list,
    queryFn: () => ordersApi.list(),
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });

export const useOrder = (id: string | undefined) =>
  useQuery({
    queryKey: orderKeys.byId(id ?? ""),
    queryFn: () => ordersApi.byId(id!),
    enabled: Boolean(id),
    // No stale window — always refetch when the detail screen opens, so a
    // manual DB change to status / paymentStatus shows immediately.
    staleTime: 0,
    refetchOnMount: "always",
    retry: skipRetryOn4xx,
  });

/**
 * Cancel an order (allowed only while pending; the server enforces it). On
 * success we update the cached order + refresh the list so the status flips
 * everywhere immediately.
 */
export const useCancelOrder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ordersApi.cancel(id),
    onSuccess: (order: Order) => {
      qc.setQueryData(orderKeys.byId(order._id), order);
      qc.invalidateQueries({ queryKey: orderKeys.list });
    },
  });
};

/**
 * Place an order from the current cart.
 *
 * On success the backend clears the cart server-side. We invalidate both
 * the cart key (so the bag/checkout reflects empty state) and the orders
 * list (so the new order appears in "Recent orders").
 */
export const useCheckout = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (input: CheckoutInput) => ordersApi.checkout(input),
    onSuccess: (order: Order) => {
      // Cart was cleared server-side as part of the transaction.
      qc.setQueryData(cartKey, undefined);
      qc.invalidateQueries({ queryKey: cartKey });
      qc.invalidateQueries({ queryKey: orderKeys.list });
      // Seed the byId cache with the freshly-returned order.
      qc.setQueryData(orderKeys.byId(order._id), order);
    },
  });
};
