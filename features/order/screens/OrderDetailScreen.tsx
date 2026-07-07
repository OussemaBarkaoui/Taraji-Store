import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { verticalScale } from "@/shared/utils/responsive";
import { useLocalSearchParams, useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { ApiError } from "@/features/auth/api/client";
import { showConfirm } from "@/shared/components/ConfirmDialog";
import { showToast } from "@/shared/components/Toast";
import { useCancelOrder, useOrder } from "@/features/order/hooks/useOrders";
import { useProductsByIds } from "@/features/product/hooks/useProducts";
import {
  formatOrderDate,
  paymentPresentation,
  statusPresentation,
} from "@/features/order/lib/status";
import { orderDetailStyles as s } from "./OrderDetailScreen.styles";

const CUSTOM_JERSEY_IMAGE = require("@/assets/customization/customization-image.png");
const CUSTOM_JERSEY_TITLE = "HOME KIT 25-26 STADIUM EDITION";

const STATUS_ORDER = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
] as const;

const STEP_ICONS: Record<
  (typeof STATUS_ORDER)[number],
  keyof typeof Ionicons.glyphMap
> = {
  pending: "receipt-outline",
  confirmed: "checkmark-circle-outline",
  preparing: "cube-outline",
  shipped: "car-outline",
  delivered: "bag-check-outline",
};

const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  const date = d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const time = d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${date} · ${time}`;
};

export default function OrderDetailScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: order, isLoading, isError } = useOrder(id);
  const cancelOrder = useCancelOrder();

  // Order lines only store `productId` (no title/thumbnail/price snapshot),
  // so hydrate the products to render them. Order totals still come from
  // the order itself — this is display-only.
  const productIds = (order?.items ?? [])
    .map((l: any) => l.productId)
    .filter(Boolean);
  const { data: hydrated = [] } = useProductsByIds(productIds);
  const productMap = new Map(hydrated.map((p) => [p.id, p]));

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/order");
  };

  if (isLoading) {
    return (
      <View style={[s.screen, s.centered]}>
        <ActivityIndicator size="large" color="#9b1917" />
      </View>
    );
  }

  if (isError || !order) {
    return (
      <View style={s.screen}>
        <View style={s.header}>
          <View style={s.headerTop}>
            <TouchableOpacity style={s.backButton} onPress={handleBack}>
              <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
            </TouchableOpacity>
            <Text style={s.headerTitle}>{t("orders.order")}</Text>
          </View>
        </View>
        <View style={s.centered}>
          <Ionicons name="alert-circle" size={scale(48)} color="#ccc" />
          <Text style={s.errorText}>{t("orders.loadOrderFailedMsg")}</Text>
        </View>
      </View>
    );
  }

  // Header pill reflects the FULFILLMENT status (pending → delivered). The
  // payment status lives in the shipping-address card below, and the full
  // fulfillment lifecycle is in the timeline card.
  const tone = statusPresentation(order.orderStatus);
  const shortId = order._id.slice(-6).toUpperCase();
  const itemCount = order.items.reduce((sum, l) => sum + l.quantity, 0);

  // Build the timeline. The server's `statusHistory` is the source of truth
  // for what *has* happened. For visualization, we also show the remaining
  // forward steps muted, unless the order was cancelled (terminal).
  const history = order.statusHistory ?? [];
  const reachedSet = new Set(history.map((h) => h.status));
  const isCancelled =
    order.orderStatus === "cancelled" || order.orderStatus === "refunded";

  // Furthest reached step for the horizontal progress bar.
  const currentIndex = isCancelled
    ? -1
    : Math.max(
        STATUS_ORDER.indexOf(order.orderStatus as (typeof STATUS_ORDER)[number]),
        STATUS_ORDER.reduce(
          (acc, step, i) => (reachedSet.has(step) ? i : acc),
          -1,
        ),
      );
  const latest = history[history.length - 1];

  const handleCancel = async () => {
    if (cancelOrder.isPending) return;
    const ok = await showConfirm({
      title: t("orders.cancelOrderQ"),
      message: t("orders.cancelConfirm"),
      confirmText: t("orders.cancelOrder"),
      cancelText: t("orders.keepOrder"),
      tone: "danger",
    });
    if (!ok) return;
    try {
      await cancelOrder.mutateAsync(order._id);
      showToast({ kind: "success", title: t("orders.orderCancelled") });
    } catch (err) {
      showToast({
        kind: "warning",
        title: t("orders.cancelFailed"),
        message:
          err instanceof ApiError ? err.message : t("orders.cancelFailedMsg"),
      });
    }
  };

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={s.headerTitle}>
              {t("orders.orderNum", { id: shortId })}
            </Text>
            <Text style={s.headerSubtitle}>
              {t("orders.placed", {
                date: formatOrderDate(order.createdAt, t),
              })}{" "}
              · {t("cart.item", { count: itemCount })}
            </Text>
          </View>
        </View>
        <View style={[s.statusPill, { backgroundColor: tone.bg }]}>
          <Text style={[s.statusPillText, { color: tone.fg }]}>
            {t(tone.label)}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        {/* ── Status progress (horizontal stepper) ──────────── */}
        {isCancelled ? (
          <View style={stepStyles.cancelledCard}>
            <Ionicons name="close-circle" size={scale(18)} color="#c62828" />
            <Text style={stepStyles.cancelledText}>
              {order.orderStatus === "refunded"
                ? t("orders.orderWasRefunded")
                : t("orders.orderWasCancelled")}
            </Text>
          </View>
        ) : (
          <View style={s.card}>
            <View style={stepStyles.nodesRow}>
              {STATUS_ORDER.map((step, i) => {
                const done = i <= currentIndex;
                return (
                  <View key={step} style={stepStyles.col}>
                    {i > 0 && (
                      <View
                        style={[
                          stepStyles.connector,
                          i <= currentIndex && stepStyles.connectorDone,
                        ]}
                      />
                    )}
                    <View
                      style={[stepStyles.node, done && stepStyles.nodeDone]}
                    >
                      <Ionicons
                        name={STEP_ICONS[step]}
                        size={scale(15)}
                        color={done ? "#f9b418" : "#bbb"}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
            <View style={stepStyles.labelsRow}>
              {STATUS_ORDER.map((step, i) => {
                const done = i <= currentIndex;
                return (
                  <Text
                    key={step}
                    style={[stepStyles.label, done && stepStyles.labelDone]}
                    numberOfLines={1}
                  >
                    {t(statusPresentation(step).label)}
                  </Text>
                );
              })}
            </View>
            {latest ? (
              <Text style={stepStyles.updatedText}>
                {t(statusPresentation(latest.status).label)} ·{" "}
                {formatDateTime(latest.changedAt)}
              </Text>
            ) : null}
          </View>
        )}

        {/* ── Items ─────────────────────────────────────────── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons name="bag" size={scale(16)} color="#9b1917" />
            <Text style={s.cardTitle}>{t("orders.items")}</Text>
          </View>
          {order.items.map((rawItem, i) => {
            // Backend order-line shape may differ from cart lines — read
            // fields defensively. Product info can be nested under
            // `product` (like cart lines) or flattened onto the line.
            const item = rawItem as any;
            // Prefer an order-line snapshot if the backend ever adds one;
            // otherwise fall back to the hydrated catalog product.
            const product =
              item.product ?? productMap.get(item.productId) ?? {};
            const title = item.title ?? product.title ?? t("orders.product");
            const thumbnail = item.thumbnail ?? product.thumbnail;
            // Backend snapshots unit price as `priceSnapshot`.
            const unitPrice =
              item.priceSnapshot ??
              item.unitPrice ??
              item.price ??
              product.price ??
              0;
            const quantity = item.quantity ?? 1;
            const isCustom = Boolean(item.isCustom);
            const size = item.size ?? "";
            const color = item.color ?? "";
            const key =
              item.lineId ??
              item._id ??
              `${item.productId ?? product.id ?? "line"}-${size}-${color}-${i}`;

            const customLabel =
              item.customization &&
              [
                item.customization.playerName,
                item.customization.playerNumber
                  ? `#${item.customization.playerNumber}`
                  : "",
                item.customization.cafBadge ? "CAF" : "",
              ]
                .filter(Boolean)
                .join(" · ");

            return (
              <View
                key={key}
                style={[
                  s.itemRow,
                  i < order.items.length - 1 && s.itemBorder,
                ]}
              >
                <Image
                  source={
                    isCustom
                      ? CUSTOM_JERSEY_IMAGE
                      : thumbnail
                        ? { uri: thumbnail }
                        : CUSTOM_JERSEY_IMAGE
                  }
                  style={s.itemImage}
                  resizeMode="cover"
                />
                <View style={s.itemBody}>
                  <View>
                    <Text style={s.itemTitle} numberOfLines={2}>
                      {isCustom ? CUSTOM_JERSEY_TITLE : title}
                    </Text>
                    <Text style={s.itemMeta}>
                      {t("orders.size", { size })}
                      {color && color !== "Default" ? ` · ${color}` : ""}
                    </Text>
                    {isCustom && customLabel ? (
                      <Text style={s.itemCustom}>{customLabel}</Text>
                    ) : null}
                  </View>
                  <View style={s.itemBottomRow}>
                    <Text style={s.itemPrice}>
                      {(unitPrice * quantity).toFixed(2)} TND
                    </Text>
                    <Text style={s.itemQty}>
                      {t("orders.qty", { count: quantity })}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* ── Totals ────────────────────────────────────────── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons name="receipt-outline" size={scale(16)} color="#9b1917" />
            <Text style={s.cardTitle}>{t("orders.summary")}</Text>
          </View>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>{t("orders.subtotal")}</Text>
            <Text style={s.totalValue}>{order.subtotal.toFixed(2)} TND</Text>
          </View>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>{t("orders.shipping")}</Text>
            <Text style={s.totalValue}>{order.shippingFee.toFixed(2)} TND</Text>
          </View>
          {order.couponDiscount > 0 ? (
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>
                {t("orders.discount")}{" "}
                {order.couponCode ? `(${order.couponCode})` : ""}
              </Text>
              <Text style={[s.totalValue, s.discountValue]}>
                -{order.couponDiscount.toFixed(2)} TND
              </Text>
            </View>
          ) : null}
          <View style={s.totalDivider} />
          <View style={s.totalRow}>
            <Text style={s.grandLabel}>{t("orders.total")}</Text>
            <Text style={s.grandValue}>{order.total.toFixed(2)} TND</Text>
          </View>
        </View>

        {/* ── Shipping address ──────────────────────────────── */}
        {(() => {
          const addr = (order.shippingAddress ?? {}) as any;
          // Read each field defensively — backend key names may differ from
          // the spec (and aren't all guaranteed to be present).
          const rows: { label: string; value?: string }[] = [
            { label: "recipient", value: addr.fullName ?? addr.name },
            { label: "phone", value: addr.phone ?? addr.phoneNumber },
            { label: "street", value: addr.street ?? addr.address },
            { label: "city", value: addr.city },
            { label: "state", value: addr.state },
            {
              label: "postcode",
              value: addr.postcode ?? addr.postalCode ?? addr.zip,
            },
            {
              label: "payment",
              value:
                order.paymentMethod === "card"
                  ? t("orders.card")
                  : order.paymentMethod === "cod"
                    ? t("orders.cod")
                    : order.paymentMethod,
            },
          ];
          const visible = rows.filter(
            (r) => r.value != null && String(r.value).trim() !== "",
          );
          const payTone = paymentPresentation(order.paymentStatus);
          return (
            <View style={s.card}>
              <View style={s.cardHeaderRow}>
                <Ionicons name="location" size={scale(16)} color="#9b1917" />
                <Text style={s.cardTitle}>{t("orders.shippingAddress")}</Text>
              </View>
              {visible.map((r) => (
                <View key={r.label} style={s.addressRow}>
                  <Text style={s.addressLabel}>{t(`orders.${r.label}`)}</Text>
                  <Text style={s.addressValue}>{r.value}</Text>
                </View>
              ))}
              <View style={s.addressRow}>
                <Text style={s.addressLabel}>{t("orders.paymentStatus")}</Text>
                <View style={[s.statusPill, { backgroundColor: payTone.bg, marginTop: 0 }]}>
                  <Text style={[s.statusPillText, { color: payTone.fg }]}>
                    {t(payTone.label)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })()}

        {/* ── Billing address (only when it differs from shipping) ── */}
        {(() => {
          const bill = (order.billingAddress ?? null) as any;
          if (!bill) return null;
          const ship = (order.shippingAddress ?? {}) as any;
          const same =
            (bill.fullName ?? "") === (ship.fullName ?? "") &&
            (bill.phone ?? "") === (ship.phone ?? "") &&
            (bill.street ?? bill.address ?? "") ===
              (ship.street ?? ship.address ?? "") &&
            (bill.city ?? "") === (ship.city ?? "") &&
            (bill.postcode ?? bill.postalCode ?? "") ===
              (ship.postcode ?? ship.postalCode ?? "");
          if (same) return null; // identical to shipping — don't clutter

          const rows: { label: string; value?: string }[] = [
            { label: "recipient", value: bill.fullName ?? bill.name },
            { label: "phone", value: bill.phone ?? bill.phoneNumber },
            { label: "street", value: bill.street ?? bill.address },
            { label: "city", value: bill.city },
            { label: "state", value: bill.state },
            {
              label: "postcode",
              value: bill.postcode ?? bill.postalCode ?? bill.zip,
            },
          ];
          const visible = rows.filter(
            (r) => r.value != null && String(r.value).trim() !== "",
          );
          if (visible.length === 0) return null;
          return (
            <View style={s.card}>
              <View style={s.cardHeaderRow}>
                <Ionicons name="receipt" size={scale(16)} color="#9b1917" />
                <Text style={s.cardTitle}>{t("orders.billingAddress")}</Text>
              </View>
              {visible.map((r) => (
                <View key={r.label} style={s.addressRow}>
                  <Text style={s.addressLabel}>{t(`orders.${r.label}`)}</Text>
                  <Text style={s.addressValue}>{r.value}</Text>
                </View>
              ))}
            </View>
          );
        })()}

        {/* ── Cancel order (only while pending) ── */}
        {order.orderStatus === "pending" && (
          <TouchableOpacity
            style={stepStyles.cancelBtn}
            activeOpacity={0.85}
            disabled={cancelOrder.isPending}
            onPress={handleCancel}
          >
            <Ionicons
              name="close-circle-outline"
              size={scale(18)}
              color="#c62828"
            />
            <Text style={stepStyles.cancelBtnText}>
              {cancelOrder.isPending
                ? t("orders.cancelling")
                : t("orders.cancelOrder")}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const STEP_NODE = scale(30);

const stepStyles = StyleSheet.create({
  nodesRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  col: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  // Connector spans from this node's center back to the previous node's center.
  connector: {
    position: "absolute",
    top: STEP_NODE / 2 - 1.25,
    right: "50%",
    width: "100%",
    height: 2.5,
    backgroundColor: "#e3e3e3",
  },
  connectorDone: {
    backgroundColor: "#9b1917",
  },
  node: {
    width: STEP_NODE,
    height: STEP_NODE,
    borderRadius: STEP_NODE / 2,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  nodeDone: {
    backgroundColor: "#9b1917",
  },
  labelsRow: {
    flexDirection: "row",
    marginTop: verticalScale(6),
  },
  label: {
    flex: 1,
    textAlign: "center",
    fontSize: scale(9.5),
    color: "#999",
    fontWeight: "600",
  },
  labelDone: {
    color: "#1a1a1a",
    fontWeight: "800",
  },
  updatedText: {
    marginTop: verticalScale(12),
    fontSize: scale(11),
    color: "#777",
    textAlign: "center",
  },
  cancelledCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    backgroundColor: "#ffebee",
    borderRadius: scale(14),
    padding: scale(14),
    marginBottom: verticalScale(14),
  },
  cancelledText: {
    flex: 1,
    fontSize: scale(13),
    fontWeight: "700",
    color: "#c62828",
  },
  cancelBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    paddingVertical: verticalScale(14),
    borderRadius: scale(14),
    backgroundColor: "#ffebee",
    borderWidth: 1,
    borderColor: "#f3c2c2",
  },
  cancelBtnText: {
    color: "#c62828",
    fontWeight: "800",
    fontSize: scale(14),
  },
});
