import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { scale } from "@/shared/utils/responsive";
import { useInfiniteOrders } from "@/features/order/hooks/useOrders";
import { useProductsByIds } from "@/features/product/hooks/useProducts";
import {
  formatOrderDate,
  paymentPresentation,
  statusPresentation,
} from "@/features/order/lib/status";
import type { Order } from "@/features/order/types";
import ShimmerBlock from "@/shared/components/ShimmerBlock";
import { myOrdersStyles as s } from "./MyOrdersScreen.styles";

const CUSTOM_JERSEY_IMAGE = require("@/assets/customization/customization-image.png");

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

export default function MyOrdersScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const q = useInfiniteOrders();
  const orders = q.data?.pages.flatMap((p) => p.items) ?? [];

  // Hydrate the first product of each order for a thumbnail (order lines store
  // only productId — no image snapshot).
  const firstProductIds = orders
    .map((o) => o.items[0]?.productId)
    .filter(Boolean) as string[];
  const { data: hydrated = [] } = useProductsByIds(firstProductIds);
  const productMap = new Map(hydrated.map((p) => [p.id, p]));

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/profile");
  };

  const renderOrder = ({ item: order }: { item: Order }) => {
    const fulfil = statusPresentation(order.orderStatus);
    const pay = paymentPresentation(order.paymentStatus);
    const itemCount = order.items.reduce((sum, l) => sum + l.quantity, 0);

    const first = order.items[0] as any;
    const product = first?.productId ? productMap.get(first.productId) : null;
    const thumbUri = first?.isCustom
      ? null
      : (first?.thumbnail ?? product?.thumbnail);

    return (
      <TouchableOpacity
        style={s.card}
        activeOpacity={0.85}
        onPress={() =>
          router.push({ pathname: "/order/[id]", params: { id: order._id } })
        }
      >
        {/* status accent bar */}
        <View style={[s.accent, { backgroundColor: fulfil.fg }]} />

        <View style={s.cardInner}>
          <View style={s.thumbWrap}>
            <Image
              source={thumbUri ? { uri: thumbUri } : CUSTOM_JERSEY_IMAGE}
              style={s.thumb}
              resizeMode="cover"
            />
            {order.items.length > 1 && (
              <View style={s.thumbCount}>
                <Text style={s.thumbCountText}>+{order.items.length - 1}</Text>
              </View>
            )}
          </View>

          <View style={s.content}>
            <View style={s.cardTopRow}>
              <Text style={s.orderId} numberOfLines={1}>
                {t("orders.orderNum", {
                  id: order._id.slice(-6).toUpperCase(),
                })}
              </Text>
              <View style={[s.statusPill, { backgroundColor: fulfil.bg }]}>
                <Ionicons
                  name={statusIcon(order.orderStatus)}
                  size={scale(11)}
                  color={fulfil.fg}
                />
                <Text
                  style={[s.statusPillText, { color: fulfil.fg }]}
                  numberOfLines={1}
                >
                  {t(fulfil.label)}
                </Text>
              </View>
            </View>

            <Text style={s.orderDate}>
              {formatOrderDate(order.createdAt, t)} ·{" "}
              {t("cart.item", { count: itemCount })}
            </Text>

            <View style={s.cardDivider} />

            <View style={s.cardBottomRow}>
              <View style={[s.payChip, { backgroundColor: pay.bg }]}>
                <View style={[s.payDot, { backgroundColor: pay.fg }]} />
                <Text style={[s.payText, { color: pay.fg }]}>
                  {t(pay.label)}
                </Text>
              </View>
              <Text style={s.total}>{order.total.toFixed(2)} TND</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <TouchableOpacity style={s.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{t("orders.myOrders")}</Text>
      </View>

      {q.isLoading ? (
        <ScrollView contentContainerStyle={s.scroll}>
          {Array.from({ length: 5 }).map((_, i) => (
            <ShimmerBlock key={`o-sk-${i}`} style={s.skeletonCard} />
          ))}
        </ScrollView>
      ) : q.isError && orders.length === 0 ? (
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
        <FlatList
          data={orders}
          keyExtractor={(o) => o._id}
          renderItem={renderOrder}
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
          onEndReachedThreshold={0.4}
          onEndReached={() => {
            if (q.hasNextPage && !q.isFetchingNextPage) q.fetchNextPage();
          }}
          ListFooterComponent={
            q.isFetchingNextPage ? (
              <ActivityIndicator
                color="#9b1917"
                style={{ marginVertical: scale(16) }}
              />
            ) : null
          }
          refreshControl={
            <RefreshControl
              refreshing={q.isRefetching && !q.isFetchingNextPage}
              onRefresh={() => q.refetch()}
              tintColor="#9b1917"
              colors={["#9b1917"]}
            />
          }
        />
      )}
    </View>
  );
}
