import type { OrderStatus, PaymentStatus } from "../types";

type StatusPresentation = {
  /** i18n key — translate with `t(label)` at the display site. */
  label: string;
  /** Background tint for the badge — light, blends on white cards. */
  bg: string;
  /** Foreground / text color. */
  fg: string;
};

const PRESENTATION: Record<OrderStatus, StatusPresentation> = {
  pending: { label: "orders.statusPending", bg: "rgba(249,180,24,0.12)", fg: "#b67e00" },
  confirmed: { label: "orders.statusConfirmed", bg: "rgba(33,150,243,0.12)", fg: "#0d6cad" },
  preparing: { label: "orders.statusPreparing", bg: "rgba(155,25,23,0.12)", fg: "#9b1917" },
  shipped: { label: "orders.statusShipped", bg: "rgba(101,55,202,0.12)", fg: "#5b34b3" },
  delivered: { label: "orders.statusDelivered", bg: "rgba(46,125,50,0.12)", fg: "#2e7d32" },
  cancelled: { label: "orders.statusCancelled", bg: "rgba(150,150,150,0.18)", fg: "#666" },
  refunded: { label: "orders.statusRefunded", bg: "rgba(150,150,150,0.18)", fg: "#666" },
};

export const statusPresentation = (
  status: OrderStatus | undefined,
): StatusPresentation => PRESENTATION[status ?? "pending"] ?? PRESENTATION.pending;

const PAYMENT_PRESENTATION: Record<PaymentStatus, StatusPresentation> = {
  pending: { label: "orders.payPending", bg: "rgba(249,180,24,0.12)", fg: "#b67e00" },
  paid: { label: "orders.payPaid", bg: "rgba(46,125,50,0.12)", fg: "#2e7d32" },
  failed: { label: "orders.payFailed", bg: "rgba(200,16,46,0.12)", fg: "#c0102e" },
  refunded: { label: "orders.payRefunded", bg: "rgba(150,150,150,0.18)", fg: "#666" },
};

export const paymentPresentation = (
  status: PaymentStatus | undefined,
): StatusPresentation =>
  PAYMENT_PRESENTATION[status ?? "pending"] ?? PAYMENT_PRESENTATION.pending;

/**
 * Format `Order.createdAt` into a short relative label for the recent-orders
 * list — "Today", "Yesterday", or `MMM D` for older. Pass a translator `tr`
 * (from `useTranslation`) to localize the relative labels.
 */
export const formatOrderDate = (
  iso: string,
  tr?: (k: string) => string,
): string => {
  const today = tr ? tr("orders.today") : "Today";
  const yesterdayLabel = tr ? tr("orders.yesterday") : "Yesterday";
  const d = new Date(iso);
  const now = new Date();
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return today;
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    d.getFullYear() === yesterday.getFullYear() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getDate() === yesterday.getDate()
  )
    return yesterdayLabel;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};
