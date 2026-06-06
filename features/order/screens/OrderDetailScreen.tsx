import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useOrder } from "@/features/order/hooks/useOrders";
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
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: order, isLoading, isError } = useOrder(id);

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
            <Text style={s.headerTitle}>Order</Text>
          </View>
        </View>
        <View style={s.centered}>
          <Ionicons name="alert-circle" size={scale(48)} color="#ccc" />
          <Text style={s.errorText}>
            We couldn't load this order. Try again from the orders tab.
          </Text>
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
  const upcomingSteps = isCancelled
    ? []
    : STATUS_ORDER.filter((step) => !reachedSet.has(step));

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={s.headerTitle}>Order #{shortId}</Text>
            <Text style={s.headerSubtitle}>
              Placed {formatOrderDate(order.createdAt)} · {itemCount} item
              {itemCount !== 1 ? "s" : ""}
            </Text>
          </View>
        </View>
        <View style={[s.statusPill, { backgroundColor: tone.bg }]}>
          <Text style={[s.statusPillText, { color: tone.fg }]}>
            {tone.label}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        {/* ── Items ─────────────────────────────────────────── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons name="bag" size={scale(16)} color="#9b1917" />
            <Text style={s.cardTitle}>Items</Text>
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
            const title = item.title ?? product.title ?? "Product";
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
                      Size {size}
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
                    <Text style={s.itemQty}>Qty {quantity}</Text>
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
            <Text style={s.cardTitle}>Summary</Text>
          </View>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Subtotal</Text>
            <Text style={s.totalValue}>{order.subtotal.toFixed(2)} TND</Text>
          </View>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Shipping</Text>
            <Text style={s.totalValue}>{order.shippingFee.toFixed(2)} TND</Text>
          </View>
          {order.couponDiscount > 0 ? (
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>
                Discount {order.couponCode ? `(${order.couponCode})` : ""}
              </Text>
              <Text style={[s.totalValue, s.discountValue]}>
                -{order.couponDiscount.toFixed(2)} TND
              </Text>
            </View>
          ) : null}
          <View style={s.totalDivider} />
          <View style={s.totalRow}>
            <Text style={s.grandLabel}>Total</Text>
            <Text style={s.grandValue}>{order.total.toFixed(2)} TND</Text>
          </View>
        </View>

        {/* ── Shipping address ──────────────────────────────── */}
        {(() => {
          const addr = (order.shippingAddress ?? {}) as any;
          // Read each field defensively — backend key names may differ from
          // the spec (and aren't all guaranteed to be present).
          const rows: { label: string; value?: string }[] = [
            { label: "Recipient", value: addr.fullName ?? addr.name },
            { label: "Phone", value: addr.phone ?? addr.phoneNumber },
            { label: "Street", value: addr.street ?? addr.address },
            { label: "City", value: addr.city },
            { label: "State", value: addr.state },
            {
              label: "Postcode",
              value: addr.postcode ?? addr.postalCode ?? addr.zip,
            },
            {
              label: "Payment",
              value:
                order.paymentMethod === "card"
                  ? "Card"
                  : order.paymentMethod === "cod"
                    ? "Cash on delivery"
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
                <Text style={s.cardTitle}>Shipping address</Text>
              </View>
              {visible.map((r) => (
                <View key={r.label} style={s.addressRow}>
                  <Text style={s.addressLabel}>{r.label}</Text>
                  <Text style={s.addressValue}>{r.value}</Text>
                </View>
              ))}
              <View style={s.addressRow}>
                <Text style={s.addressLabel}>Payment status</Text>
                <View style={[s.statusPill, { backgroundColor: payTone.bg, marginTop: 0 }]}>
                  <Text style={[s.statusPillText, { color: payTone.fg }]}>
                    {payTone.label}
                  </Text>
                </View>
              </View>
            </View>
          );
        })()}

        {/* ── Timeline ──────────────────────────────────────── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons
              name="time-outline"
              size={scale(16)}
              color="#9b1917"
            />
            <Text style={s.cardTitle}>Order timeline</Text>
          </View>

          {/* Done states from server */}
          {history.map((entry, i) => {
            const entryTone = statusPresentation(entry.status);
            const isLast =
              i === history.length - 1 && upcomingSteps.length === 0;
            return (
              <View key={`${entry.status}-${entry.changedAt}-${i}`} style={s.timelineRow}>
                <View style={s.timelineDotWrap}>
                  <View
                    style={[s.timelineDot, { backgroundColor: entryTone.fg }]}
                  />
                  {!isLast ? <View style={s.timelineLine} /> : null}
                </View>
                <View style={s.timelineBody}>
                  <Text style={s.timelineLabel}>{entryTone.label}</Text>
                  <Text style={s.timelineWhen}>
                    {formatDateTime(entry.changedAt)}
                  </Text>
                  {entry.note ? (
                    <Text style={s.timelineNote}>“{entry.note}”</Text>
                  ) : null}
                </View>
              </View>
            );
          })}

          {/* Muted upcoming steps */}
          {upcomingSteps.map((step, i) => {
            const stepTone = statusPresentation(step);
            const isLast = i === upcomingSteps.length - 1;
            return (
              <View key={`upcoming-${step}`} style={s.timelineRow}>
                <View style={s.timelineDotWrap}>
                  <View
                    style={[
                      s.timelineDot,
                      { backgroundColor: "#e2e2e2" },
                    ]}
                  />
                  {!isLast ? <View style={s.timelineLine} /> : null}
                </View>
                <View style={s.timelineBody}>
                  <Text style={[s.timelineLabel, { color: "#999" }]}>
                    {stepTone.label}
                  </Text>
                  <Text style={s.timelineWhen}>Pending</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
