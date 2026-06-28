import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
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
        <Text style={s.headerTitle}>{t("orders.myOrders")}</Text>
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
          <Text style={s.emptyTitle}>{t("orders.loadOrdersFailed")}</Text>
          <Text style={s.emptySub}>{t("orders.checkConnection")}</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={s.centered}>
          <Ionicons name="receipt-outline" size={scale(48)} color="#ccc" />
          <Text style={s.emptyTitle}>{t("orders.noOrders")}</Text>
          <Text style={s.emptySub}>{t("orders.noOrdersSub")}</Text>
          <TouchableOpacity
            style={s.shopBtn}
            onPress={() => router.replace("/(tabs)/home")}
          >
            <Text style={s.shopBtnText}>{t("orders.startShopping")}</Text>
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
                      {t("orders.orderNum", {
                        id: order._id.slice(-6).toUpperCase(),
                      })}
                    </Text>
                    <Text style={s.orderDate}>
                      {formatOrderDate(order.createdAt, t)} ·{" "}
                      {t("cart.item", { count: itemCount })}
                    </Text>
                  </View>
                  <View
                    style={[s.badge, { backgroundColor: pay.bg }]}
                  >
                    <Text style={[s.badgeText, { color: pay.fg }]}>
                      {t(pay.label)}
                    </Text>
                  </View>
                </View>

                <View style={s.cardDivider} />

                <View style={s.cardBottomRow}>
                  <View style={[s.badge, { backgroundColor: fulfil.bg }]}>
                    <Text style={[s.badgeText, { color: fulfil.fg }]}>
                      {t(fulfil.label)}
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
