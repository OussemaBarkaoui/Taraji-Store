import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { useOrders } from "@/features/order/hooks/useOrders";
import { useProductsByIds } from "@/features/product/hooks/useProducts";
import {
  formatOrderDate,
  paymentPresentation,
} from "@/features/order/lib/status";
import { recentOrdersStyles as styles } from "./RecentOrders.styles";

const MAX_RECENT = 6;

/**
 * Server-backed list of the user's recent orders, with status badge and a
 * short summary line. Replaces the old hard-coded `TRANSACTIONS` mock.
 *
 * Hidden entirely when the user has no orders yet — the section header
 * disappears so the screen doesn't show "Recent Orders / 0 transactions".
 */
export function RecentOrders() {
  const { data: orders = [], isLoading } = useOrders();
  const recent = orders.slice(0, MAX_RECENT);

  // Order lines carry only `productId` (no title snapshot), so hydrate the
  // first product of each recent order to show a real name.
  const firstProductIds = recent
    .map((o) => o.items[0]?.productId)
    .filter(Boolean) as string[];
  const { data: hydrated = [] } = useProductsByIds(firstProductIds);
  const titleById = new Map(hydrated.map((p) => [p.id, p.title]));

  // Don't render the section while the first fetch is in flight — the rest
  // of the screen (loyalty points, leaderboard) carries the visual weight.
  if (isLoading) return null;
  if (recent.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <Text style={styles.sectionSubtitle}>
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </Text>
        </View>
      </View>

      <View style={styles.txCard}>
        {recent.map((order, i) => {
          const tone = paymentPresentation(order.paymentStatus);
          const itemCount = order.items.reduce(
            (sum, line) => sum + line.quantity,
            0,
          );
          const firstProductId = order.items[0]?.productId;
          const firstTitle =
            (firstProductId && titleById.get(firstProductId)) || "Order";

          return (
            <View
              key={order._id}
              style={[styles.txRow, i < recent.length - 1 && styles.txBorder]}
            >
              <View
                style={[
                  styles.txIcon,
                  { backgroundColor: "rgba(155,25,23,0.08)" },
                ]}
              >
                <Ionicons name="bag" size={scale(17)} color={COLORS.RED} />
              </View>
              <View style={styles.txInfo}>
                <Text style={styles.txTitle} numberOfLines={1}>
                  {itemCount > 1
                    ? `${firstTitle} +${itemCount - 1} more`
                    : firstTitle}
                </Text>
                <Text style={styles.txDesc} numberOfLines={1}>
                  #{order._id.slice(-6).toUpperCase()} · {itemCount} item
                  {itemCount !== 1 ? "s" : ""}
                </Text>
                <View
                  style={[styles.statusBadge, { backgroundColor: tone.bg }]}
                >
                  <Text style={[styles.statusText, { color: tone.fg }]}>
                    {tone.label}
                  </Text>
                </View>
              </View>
              <View style={styles.txRight}>
                <Text style={[styles.txAmt, { color: COLORS.TEXT }]}>
                  −{order.total.toFixed(2)} TND
                </Text>
                <Text style={styles.txDate}>
                  {formatOrderDate(order.createdAt)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
