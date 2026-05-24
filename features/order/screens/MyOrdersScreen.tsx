import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useOrders } from "@/features/order/hooks/useOrders";
import {
  formatOrderDate,
  paymentPresentation,
  statusPresentation,
} from "@/features/order/lib/status";
import ShimmerBlock from "@/shared/components/ShimmerBlock";
import { myOrdersStyles as s } from "./MyOrdersScreen.styles";

export default function MyOrdersScreen() {
  const router = useRouter();
  const { data: orders = [], isLoading, isError } = useOrders();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/profile");
  };

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <TouchableOpacity style={s.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>My Orders</Text>
      </View>

      {isLoading ? (
        <ScrollView contentContainerStyle={s.scroll}>
          {Array.from({ length: 5 }).map((_, i) => (
            <ShimmerBlock key={`o-sk-${i}`} style={s.skeletonCard} />
          ))}
        </ScrollView>
      ) : isError && orders.length === 0 ? (
        <View style={s.centered}>
          <Ionicons name="cloud-offline-outline" size={scale(48)} color="#ccc" />
          <Text style={s.emptyTitle}>Couldn't load your orders</Text>
          <Text style={s.emptySub}>Check your connection and try again.</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={s.centered}>
          <Ionicons name="receipt-outline" size={scale(48)} color="#ccc" />
          <Text style={s.emptyTitle}>No orders yet</Text>
          <Text style={s.emptySub}>
            When you place an order, it'll show up here so you can track it.
          </Text>
          <TouchableOpacity
            style={s.shopBtn}
            onPress={() => router.replace("/(tabs)/home")}
          >
            <Text style={s.shopBtnText}>Start shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          {orders.map((order) => {
            const fulfil = statusPresentation(order.orderStatus);
            const pay = paymentPresentation(order.paymentStatus);
            const itemCount = order.items.reduce(
              (sum, l) => sum + l.quantity,
              0,
            );
            return (
              <TouchableOpacity
                key={order._id}
                style={s.card}
                activeOpacity={0.7}
                onPress={() =>
                  router.push({
                    pathname: "/order/[id]",
                    params: { id: order._id },
                  })
                }
              >
                <View style={s.cardTopRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.orderId}>
                      Order #{order._id.slice(-6).toUpperCase()}
                    </Text>
                    <Text style={s.orderDate}>
                      {formatOrderDate(order.createdAt)} · {itemCount} item
                      {itemCount !== 1 ? "s" : ""}
                    </Text>
                  </View>
                  <View
                    style={[s.badge, { backgroundColor: pay.bg }]}
                  >
                    <Text style={[s.badgeText, { color: pay.fg }]}>
                      {pay.label}
                    </Text>
                  </View>
                </View>

                <View style={s.cardDivider} />

                <View style={s.cardBottomRow}>
                  <View style={[s.badge, { backgroundColor: fulfil.bg }]}>
                    <Text style={[s.badgeText, { color: fulfil.fg }]}>
                      {fulfil.label}
                    </Text>
                  </View>
                  <Text style={s.total}>{order.total.toFixed(2)} TND</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}
