export type Customization = {
  playerName: string;
  playerNumber: string;
  /** "Coupe d'Afrique" sleeve badge add-on. Optional — defaults to false. */
  cafBadge?: boolean;
};

/** Inline-hydrated product summary shipped with every cart line. */
export type CartLineProduct = {
  id: string;
  title: string;
  price: number;
  currency: string;
  thumbnail: string;
  stockLabel?: string;
};

/** One server-side cart line. */
export type CartLine = {
  lineId: string;
  productId: string;
  size: string;
  color: string;
  quantity: number;
  isCustom: boolean;
  customization: Customization | null;
  customizationFee: number;
  nonRefundable: boolean;
  addedAt: string;
  product: CartLineProduct;
  /**
   * Live remaining stock for this exact (productId, color, size), server-
   * computed on every read. `0` = sold out (or combo no longer exists);
   * custom lines are always `1` (server-locked). FE caps "+" at this and
   * flags lines where `quantity > availableQty`.
   */
  availableQty: number;
};

export type AppliedCoupon = {
  code: string;
  discountAmount: number;
};

/** Full server cart response. Computed fields recomputed by the backend on every read. */
export type ServerCart = {
  items: CartLine[];
  appliedCoupon: AppliedCoupon | null;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  itemCount: number;
};

/**
 * Payload for `POST /cart/items`. The server ignores any client-supplied
 * `lineId`, `customizationFee`, or `nonRefundable` — those are server-set.
 */
export type AddItemInput = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  isCustom?: boolean;
  customization?: Customization;
};

/* ── Legacy alias kept so existing imports compile. Same shape as AppliedCoupon. */
export type Coupon = AppliedCoupon;
