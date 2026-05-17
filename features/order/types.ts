/**
 * Order types — mirror the server's `Order` schema.
 *
 * `status` matches the admin-managed lifecycle. The wording is intentionally
 * customer-facing — these strings can show up directly in the order list
 * without translation.
 */
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";

/**
 * Field names match the backend DTO exactly — `street`, `city`, `state`,
 * `postcode` (not `address`, `postalCode`). UI labels can differ; the
 * wire format is what matters here.
 *
 * NOTE: the backend currently requires both `city` and `state`. The mobile
 * UI only has one locality field — we send the same value to both until
 * the backend either makes `state` optional or the UI grows a state field.
 */
export type ShippingAddress = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postcode: string;
};

export type PaymentMethod = "card" | "cod";

/**
 * Payment state, independent of the fulfillment `status`. Set manually in
 * Mongo for now; a real payment webhook will own it once the payment API
 * is integrated.
 */
export type PaymentStatus = "unpaid" | "paid" | "refunded";

/** Snapshot of a single line at the moment the order was created. */
export type OrderLine = {
  lineId: string;
  productId: string;
  /** Snapshot — the product's title at order time. Doesn't change if the
   *  product is later renamed. */
  title: string;
  thumbnail: string;
  size: string;
  color: string;
  quantity: number;
  /** Snapshot of unit price + customizationFee at order time. */
  unitPrice: number;
  isCustom: boolean;
  customization: {
    playerName: string;
    playerNumber: string;
    cafBadge?: boolean;
  } | null;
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
  paymentMethod: PaymentMethod;
  /** Read straight from the DB. Defaults to "unpaid" if absent. */
  paymentStatus?: PaymentStatus;
  /** Optional buyer note. Capped at 500 chars on the backend. */
  note?: string;
  subtotal: number;
  shippingFee: number;
  /** Snapshot of the discount applied at checkout. */
  couponCode: string | null;
  couponDiscount: number;
  total: number;
  status: OrderStatus;
  /** Append-only timeline — `pending` entry written by checkout, then one
   *  per admin transition. Sorted oldest first. */
  statusHistory: OrderStatusHistoryEntry[];
  createdAt: string;
  updatedAt: string;
};

export type CheckoutInput = {
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  note?: string;
};

export type OrdersListResponse = {
  items: Order[];
};
