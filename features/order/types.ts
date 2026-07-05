/**
 * Order types — mirror the backend `Order` schema exactly.
 *
 *   PaymentStatus: pending | paid | failed | refunded
 *   OrderStatus:   pending | confirmed | preparing | shipped |
 *                  delivered | cancelled | refunded
 *
 * The fulfillment field on the document is `orderStatus` (NOT `status`).
 */
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type PaymentMethod = "card" | "cod";

/**
 * Shipping address. Field names match the backend `AddressSchema`.
 * `state` is optional server-side; the checkout duplicates `city` into it.
 */
export type ShippingAddress = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state?: string;
  postcode: string;
};

/**
 * One order line — mirrors the backend `OrderItem` subschema. There is NO
 * title/thumbnail snapshot and NO lineId (the subschema is `{ _id: false }`).
 * Product display data is hydrated client-side from `productId`.
 */
export type OrderLine = {
  productId: string;
  size?: string;
  color?: string;
  quantity: number;
  isCustom?: boolean;
  customization?: {
    playerName?: string;
    playerNumber?: string;
    cafBadge?: boolean;
  } | null;
  customizationFee?: number;
  nonRefundable?: boolean;
  /** Unit price captured at order time (backend `priceSnapshot`). */
  priceSnapshot: number;
};

export type OrderStatusHistoryEntry = {
  status: OrderStatus;
  changedAt: string;
  /** Admin user id; null = system (e.g. initial checkout entry). */
  changedBy: string | null;
  note: string | null;
};

export type Order = {
  _id: string;
  userId: string;
  items: OrderLine[];
  shippingAddress: ShippingAddress;
  /** Present when the customer used a separate billing address at checkout. */
  billingAddress?: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  /** Defaults to "pending" server-side. */
  paymentStatus: PaymentStatus;
  /** Fulfillment lifecycle. Defaults to "pending" server-side. */
  orderStatus: OrderStatus;
  trackingNumber?: string;
  couponCode: string | null;
  couponDiscount: number;
  /** Append-only timeline — one entry per status transition. */
  statusHistory: OrderStatusHistoryEntry[];
  createdAt: string;
  updatedAt: string;
};

export type CheckoutInput = {
  shippingAddress: ShippingAddress;
  /**
   * Optional separate billing address. When omitted, the backend should treat
   * billing as identical to `shippingAddress`.
   */
  billingAddress?: ShippingAddress;
  paymentMethod: PaymentMethod;
  note?: string;
};

export type OrdersListResponse = {
  items: Order[];
  total: number;
  limit: number;
  offset: number;
};
