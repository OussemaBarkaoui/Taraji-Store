import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { useOrders } from "@/features/order/hooks/useOrders";
import { useProductsByIds } from "@/features/product/hooks/useProducts";
import { useCart } from "@/features/cart/context/CartContext";
import { showToast } from "@/shared/components/Toast";
import ShimmerBlock from "@/shared/components/ShimmerBlock";
import type { Order } from "@/features/order/types";
import {
  formatOrderDate,
  statusPresentation,
} from "@/features/order/lib/status";
import { recentOrdersStyles as styles } from "./RecentOrders.styles";

const MAX_RECENT = 6;

const STATUS_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  pending: "time-outline",
  confirmed: "checkmark-circle",
  preparing: "cube",
  shipped: "car",
  delivered: "bag-check",
  cancelled: "close-circle",
  refunded: "arrow-undo",
};
const statusIcon = (st?: string): keyof typeof Ionicons.glyphMap =>
  STATUS_ICON[st ?? "pending"] ?? "ellipse";

type Props = {
  /**
   * When true (the dedicated "My Orders" tab), render a friendly empty state
   * instead of hiding the section. When false/omitted (legacy inline usage),
   * the section hides itself when empty so it doesn't clutter a mixed screen.
   */
  standalone?: boolean;
};

/**
 * Server-backed list of the user's recent orders, with status badge and a
 * short summary line. Replaces the old hard-coded `TRANSACTIONS` mock.
 *
 * Hidden entirely when the user has no orders yet (inline mode) — the section
 * header disappears so the screen doesn't show "Recent Orders / 0 transactions".
 * In `standalone` mode it shows an empty state instead.
 */
export function RecentOrders({ standalone = false }: Props) {
  const router = useRouter();
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const { data: orders = [], isLoading } = useOrders();
  const recent = orders.slice(0, MAX_RECENT);

  // Which order is currently being re-added to the cart (for the button spinner).
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  // Order lines carry only `productId` (no title/thumbnail snapshot), so
  // hydrate the first product of each recent order for the name + photo.
  const firstProductIds = recent
    .map((o) => o.items[0]?.productId)
    .filter(Boolean) as string[];
  const { data: hydrated = [] } = useProductsByIds(firstProductIds);
  const productById = new Map(hydrated.map((p) => [p.id, p]));

  // "Buy again" — re-add every line of the order to the cart, then jump to it.
  const handleBuyAgain = async (order: Order) => {
    setReorderingId(order._id);
    try {
      for (const line of order.items) {
        await addToCart({
          productId: line.productId,
          size: line.size ?? "",
          color: line.color || "Default",
          quantity: line.quantity,
          isCustom: line.isCustom,
          customization: line.customization
            ? {
                playerName: line.customization.playerName ?? "",
                playerNumber: line.customization.playerNumber ?? "",
                cafBadge: line.customization.cafBadge,
              }
            : undefined,
        });
      }
      showToast({ kind: "success", title: t("orders.addedToCart") });
      router.push("/(tabs)/cart");
    } catch {
      showToast({
        kind: "warning",
        title: t("orders.couldntAddSome"),
        message: t("orders.couldntAddSomeMsg"),
      });
    } finally {
      setReorderingId(null);
    }
  };

  // Inline mode: stay invisible while loading / when empty so it never
  // clutters a mixed screen. Standalone mode renders its own states below.
  if (!standalone && isLoading) return null;
  if (!standalone && recent.length === 0) return null;

  // Standalone loading: show a skeleton instead of flashing "0 orders".
  if (standalone && isLoading && recent.length === 0) {
    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t("orders.recentOrders")}</Text>
        </View>
        <View style={styles.txCard}>
          {Array.from({ length: 4 }).map((_, i) => (
            <ShimmerBlock key={`ro-sk-${i}`} style={styles.skeletonRow} />
          ))}
        </View>
      </View>
    );
  }

  if (standalone && !isLoading && recent.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Ionicons name="receipt-outline" size={scale(46)} color="#ddd" />
        <Text style={styles.emptyTitle}>{t("orders.noOrders")}</Text>
        <Text style={styles.emptySubtitle}>{t("orders.recentEmptySub")}</Text>
      </View>
    );
  }

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{t("orders.recentOrders")}</Text>
          <Text style={styles.sectionSubtitle}>
            {t("orders.orderCount", { count: orders.length })}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/orders")}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.seeAll}>{t("common.seeAll")}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.txCard}>
        {recent.map((order, i) => {
          // Show the FULFILLMENT status (pending → delivered) here — payment
          // status lives on the order detail screen only.
          const tone = statusPresentation(order.orderStatus);
          const itemCount = order.items.reduce(
            (sum, line) => sum + line.quantity,
            0,
          );
          const firstProductId = order.items[0]?.productId;
          const firstProduct = firstProductId
            ? productById.get(firstProductId)
            : undefined;
          const firstTitle = firstProduct?.title || "Order";
          const thumbnail = firstProduct?.thumbnail;
          const isReordering = reorderingId === order._id;
          // Number of DISTINCT products in the order (each line = one product).
          // Drives both the "+N more" title and the photo badge.
          const distinctCount = order.items.length;
          const extraCount = distinctCount - 1;

          return (
            <View key={order._id} style={styles.card}>
              <View style={[styles.accent, { backgroundColor: tone.fg }]} />
              <View style={styles.cardInner}>
                <TouchableOpacity
                  style={styles.txMain}
                  activeOpacity={0.7}
                  onPress={() =>
                    router.push({
                      pathname: "/order/[id]",
                      params: { id: order._id },
                    })
                  }
                >
                <View style={styles.txImageWrap}>
                  {thumbnail ? (
                    <Image
                      source={{ uri: thumbnail }}
                      style={styles.txImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={[styles.txImage, styles.txImageFallback]}>
                      <Ionicons
                        name="bag"
                        size={scale(18)}
                        color={COLORS.GOLD}
                      />
                    </View>
                  )}
                  {extraCount > 0 && (
                    <View style={styles.moreBadge}>
                      <Text style={styles.moreBadgeText}>+{extraCount}</Text>
                    </View>
                  )}
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txTitle} numberOfLines={1}>
                    {extraCount > 0
                      ? `${firstTitle} ${t("orders.plusMore", { count: extraCount })}`
                      : firstTitle}
                  </Text>
                  <Text style={styles.txDesc} numberOfLines={1}>
                    #{order._id.slice(-6).toUpperCase()} ·{" "}
                    {t("cart.item", { count: itemCount })}
                  </Text>
                  <View
                    style={[styles.statusBadge, { backgroundColor: tone.bg }]}
                  >
                    <Ionicons
                      name={statusIcon(order.orderStatus)}
                      size={scale(11)}
                      color={tone.fg}
                    />
                    <Text style={[styles.statusText, { color: tone.fg }]}>
                      {t(tone.label)}
                    </Text>
                  </View>
                </View>
                <View style={styles.txRight}>
                  <Text style={[styles.txAmt, { color: COLORS.TEXT }]}>
                    {order.total.toFixed(2)} TND
                  </Text>
                  <Text style={styles.txDate}>
                    {formatOrderDate(order.createdAt, t)}
                  </Text>
                </View>
                </TouchableOpacity>

              <View style={styles.txDivider} />

              {/* Buy again — re-adds the whole order to the cart */}
              <TouchableOpacity
                style={styles.buyAgainBtn}
                activeOpacity={0.8}
                disabled={isReordering}
                onPress={() => handleBuyAgain(order)}
              >
                {isReordering ? (
                  <ActivityIndicator size="small" color={COLORS.DARK_RED} />
                ) : (
                  <>
                    <Ionicons
                      name="refresh"
                      size={scale(14)}
                      color={COLORS.DARK_RED}
                    />
                    <Text style={styles.buyAgainText}>{t("orders.buyAgain")}</Text>
                  </>
                )}
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
