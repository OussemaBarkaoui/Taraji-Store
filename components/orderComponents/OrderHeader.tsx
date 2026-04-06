import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "../../lib/responsive";
<<<<<<< Updated upstream
import { CART_ITEMS_COUNT, COLORS } from "../../lib/data/OrderConstants";

export function OrderHeader() {
  const router = useRouter();
=======
import { COLORS } from "../../lib/data/OrderConstants";
import { useCart } from "../../lib/context/CartContext";

export function OrderHeader() {
  const router = useRouter();
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
>>>>>>> Stashed changes

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <Text style={styles.greeting}>March 2026</Text>
          <Text style={styles.userName}>Orders</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="notifications-outline" size={scale(20)} color="#fff" />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.push("/cart")}>
            <Ionicons name="cart-outline" size={scale(20)} color="#fff" />
<<<<<<< Updated upstream
            {CART_ITEMS_COUNT > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{CART_ITEMS_COUNT}</Text>
=======
            {cartItemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
>>>>>>> Stashed changes
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.HEADER,
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: { fontSize: scale(13), color: "rgba(255,255,255,0.55)", fontWeight: "500" },
  userName: { fontSize: scale(20), fontWeight: "700", color: "#fff", marginTop: verticalScale(2) },
  headerActions: { flexDirection: "row", gap: scale(10) },
  headerBtn: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: scale(8),
    right: scale(9),
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
<<<<<<< Updated upstream
    backgroundColor: COLORS.RED,
=======
    backgroundColor: COLORS.GOLD,
>>>>>>> Stashed changes
    borderWidth: 1.5,
    borderColor: COLORS.HEADER,
  },
  cartBadge: {
    position: "absolute",
    top: scale(6),
    right: scale(6),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: COLORS.GOLD,
    borderWidth: 1.5,
    borderColor: COLORS.HEADER,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { fontSize: scale(10), fontWeight: "700", color: COLORS.DARK_RED },
});
