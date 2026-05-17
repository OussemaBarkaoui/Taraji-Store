import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { useOrders } from "@/features/order/hooks/useOrders";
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
  const router = useRouter();
  const { data: orders = [], isLoading } = useOrders();
  const recent = orders.slice(0, MAX_RECENT);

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
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.txCard}>
        {recent.map((order, i) => {
          const tone = paymentPresentation(order.paymentStatus);
          const itemCount = order.items.reduce(
            (sum, line) => sum + line.quantity,
            0,
          );
          const firstTitle = order.items[0]?.title ?? "Order";

          return (
            <TouchableOpacity
              key={order._id}
              style={[styles.txRow, i < recent.length - 1 && styles.txBorder]}
              activeOpacity={0.7}
              onPress={() =>
                router.push({
                  pathname: "/order/[id]",
                  params: { id: order._id },
                })
              }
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
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
