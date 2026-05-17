import { createContext, useCallback, useContext, useMemo } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { useAuthStore } from "@/features/auth/store/authStore";
import { cartApi } from "../api/cart.api";
import type {
  AddItemInput,
  AppliedCoupon,
  CartLine,
  ServerCart,
} from "../types";

export type { CartLine, AppliedCoupon };
/** @deprecated Use `CartLine` (server-shaped) instead. Kept so old imports compile. */
export type CartItem = CartLine;
/** @deprecated Use `AppliedCoupon` instead. */
export type Coupon = AppliedCoupon;

export const cartKey = ["cart"] as const;

const EMPTY_CART: ServerCart = {
  items: [],
  appliedCoupon: null,
  subtotal: 0,
  shippingFee: 0,
  discount: 0,
  total: 0,
  itemCount: 0,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

/**
 * Recompute totals client-side for optimistic updates. The server is the
 * source of truth — this is only used between `onMutate` and `onSettled`
 * so the +/- buttons feel instant.
 */
const recomputeTotals = (cart: ServerCart): ServerCart => {
  const subtotal = cart.items.reduce(
    (sum, line) =>
      sum + line.quantity * (line.product.price + line.customizationFee),
    0,
  );
  const itemCount = cart.items.reduce((sum, line) => sum + line.quantity, 0);
  // Discount can't be recomputed safely client-side — keep the last known
  // server value; if the coupon is now invalid (subtotal below minimum),
  // the server will overwrite on next read.
  const discount = cart.discount;
  const shippingFee = cart.shippingFee;
  return {
    ...cart,
    subtotal,
    itemCount,
    total: subtotal + shippingFee - discount,
  };
};

type CartContextValue = {
  /** Full server cart. Always defined — `EMPTY_CART` until first fetch. */
  cart: ServerCart;
  cartItems: CartLine[];
  isLoading: boolean;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  appliedCoupon: AppliedCoupon | null;

  addToCart: (input: AddItemInput) => Promise<void>;
  /** lineId-based — every server line has a stable lineId. */
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  clearCart: () => Promise<void>;

  /**
   * Applies a coupon code. Returns `{ ok: true }` on success, `{ ok: false,
   * message }` on a 4xx server rejection so the caller can show the inline
   * message. Throws on network / 5xx.
   */
  applyCoupon: (code: string) => Promise<{ ok: boolean; message?: string }>;
  removeCoupon: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const qc = useQueryClient();
  const accessToken = useAuthStore((s) => s.accessToken);
  const isAuthed = Boolean(accessToken);

  // ── Read ──────────────────────────────────────────────────────
  const cartQuery = useQuery({
    queryKey: cartKey,
    queryFn: () => cartApi.get(),
    enabled: isAuthed,
    staleTime: 1000 * 30,
    retry: skipRetryOn4xx,
  });

  const cart: ServerCart = cartQuery.data ?? EMPTY_CART;

  // ── Mutations ─────────────────────────────────────────────────
  // All mutations swap the server response straight into the cache so we
  // skip a follow-up GET; on error we restore the previous snapshot.

  const addMutation = useMutation({
    mutationFn: (input: AddItemInput) => cartApi.addItem(input),
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  const updateMutation = useMutation({
    mutationFn: ({ lineId, quantity }: { lineId: string; quantity: number }) =>
      cartApi.updateItem(lineId, quantity),
    onMutate: async ({ lineId, quantity }) => {
      await qc.cancelQueries({ queryKey: cartKey });
      const prev = qc.getQueryData<ServerCart>(cartKey);
      if (prev) {
        const next = recomputeTotals({
          ...prev,
          items:
            quantity === 0
              ? prev.items.filter((i) => i.lineId !== lineId)
              : prev.items.map((i) =>
                  i.lineId === lineId ? { ...i, quantity } : i,
                ),
        });
        qc.setQueryData(cartKey, next);
      }
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(cartKey, ctx.prev);
    },
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  const removeMutation = useMutation({
    mutationFn: (lineId: string) => cartApi.removeItem(lineId),
    onMutate: async (lineId) => {
      await qc.cancelQueries({ queryKey: cartKey });
      const prev = qc.getQueryData<ServerCart>(cartKey);
      if (prev) {
        const next = recomputeTotals({
          ...prev,
          items: prev.items.filter((i) => i.lineId !== lineId),
        });
        qc.setQueryData(cartKey, next);
      }
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(cartKey, ctx.prev);
    },
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  const clearMutation = useMutation({
    mutationFn: () => cartApi.clear(),
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  const applyCouponMutation = useMutation({
    mutationFn: (code: string) => cartApi.applyCoupon(code),
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  const removeCouponMutation = useMutation({
    mutationFn: () => cartApi.removeCoupon(),
    onSuccess: (next) => qc.setQueryData(cartKey, next),
  });

  // ── Callbacks ─────────────────────────────────────────────────
  const addToCart = useCallback(
    async (input: AddItemInput) => {
      await addMutation.mutateAsync(input);
    },
    [addMutation],
  );

  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      await updateMutation.mutateAsync({ lineId, quantity });
    },
    [updateMutation],
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      await removeMutation.mutateAsync(lineId);
    },
    [removeMutation],
  );

  const clearCart = useCallback(async () => {
    await clearMutation.mutateAsync();
  }, [clearMutation]);

  const applyCoupon = useCallback(
    async (code: string) => {
      try {
        await applyCouponMutation.mutateAsync(code);
        return { ok: true as const };
      } catch (err) {
        if (
          err instanceof ApiError &&
          err.status &&
          err.status >= 400 &&
          err.status < 500
        ) {
          return { ok: false as const, message: err.message };
        }
        throw err;
      }
    },
    [applyCouponMutation],
  );

  const removeCoupon = useCallback(async () => {
    await removeCouponMutation.mutateAsync();
  }, [removeCouponMutation]);

  const value: CartContextValue = useMemo(
    () => ({
      cart,
      cartItems: cart.items,
      isLoading: cartQuery.isLoading,
      itemCount: cart.itemCount,
      subtotal: cart.subtotal,
      shippingFee: cart.shippingFee,
      discount: cart.discount,
      total: cart.total,
      appliedCoupon: cart.appliedCoupon,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
    }),
    [
      cart,
      cartQuery.isLoading,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
