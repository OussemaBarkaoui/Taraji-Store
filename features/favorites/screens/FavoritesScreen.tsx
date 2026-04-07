import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { products } from "@/features/product/data/products";
import { useCart } from "@/features/cart/context/CartContext";

type FavoriteItem = {
  productId: string;
};

const INITIAL_FAVORITES: FavoriteItem[] = [
  { productId: "1" },
  { productId: "2" },
];

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteItem[]>(INITIAL_FAVORITES);
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const getProduct = (id: string) => products.find((p) => p.id === id);

  const navigateToCart = () => {
    router.push("/cart");
  };

  const removeFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.filter((item) => item.productId !== productId)
    );
  };

  const navigateToProduct = (id: string) => {
    router.push({ pathname: "/product/[id]", params: { id } });
  };

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyScreen}>
        <View style={styles.emptyIconWrap}>
          <Ionicons name="heart-outline" size={scale(64)} color="#ddd" />
        </View>
        <Text style={styles.emptyTitle}>Your Favorites is Empty</Text>
        <Text style={styles.emptySubtitle}>
          Add your favorite Taraji gear to your wishlist
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>My Favorites</Text>
          <View style={styles.headerActions}>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>
                {favorites.length}{" "}
                {favorites.length === 1 ? "item" : "items"}
              </Text>
            </View>
            <TouchableOpacity style={styles.cartBtn} onPress={navigateToCart}>
              <Ionicons
                name="cart-outline"
                size={scale(20)}
                color="#fff"
              />
              {cartItemCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {favorites.map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;

          return (
            <View key={item.productId} style={styles.favoriteItem}>
              <TouchableOpacity
                onPress={() => navigateToProduct(item.productId)}
                activeOpacity={0.8}
              >
                <Image
                  source={{ uri: product.heroImage }}
                  style={styles.itemImage}
                />
              </TouchableOpacity>

              <View style={styles.itemDetails}>
                <View style={styles.itemTopRow}>
                  <View style={styles.itemTitleWrap}>
                    <Text style={styles.itemTitle} numberOfLines={2}>
                      {product.title}
                    </Text>
                    {product.stockLabel && (
                      <Text style={styles.stockLabel}>
                        {product.stockLabel}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => removeFavorite(item.productId)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Ionicons
                      name="heart"
                      size={scale(20)}
                      color="#C8102E"
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.itemFooter}>
                  <Text style={styles.itemPrice}>
                    {product.price.toFixed(2)}{" "}
                    <Text style={styles.itemCurrency}>{product.currency}</Text>
                  </Text>
                  <TouchableOpacity
                    style={styles.addToCartBtn}
                    onPress={() => navigateToProduct(item.productId)}
                  >
                    <Ionicons
                      name="cart"
                      size={scale(16)}
                      color="#fff"
                    />
                    <Text style={styles.addToCartText}>View</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    backgroundColor: "#111",
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: scale(22),
    fontWeight: "700",
    color: "#fff",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  headerBadge: {
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(12),
  },
  headerBadgeText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#9b1917",
  },
  cartBtn: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: scale(6),
    right: scale(6),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: "#f9b418",
    borderWidth: 1.5,
    borderColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "#9b1917",
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
  },
  favoriteItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: scale(16),
    marginBottom: verticalScale(12),
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f0f0f0",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  itemImage: {
    width: scale(100),
    height: scale(100),
    backgroundColor: "#f5f5f5",
  },
  itemDetails: {
    flex: 1,
    padding: scale(12),
    justifyContent: "space-between",
  },
  itemTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: verticalScale(8),
  },
  itemTitleWrap: {
    flex: 1,
    marginRight: scale(8),
  },
  itemTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(3),
  },
  stockLabel: {
    fontSize: scale(10),
    fontWeight: "600",
    color: "#C8102E",
    marginTop: verticalScale(2),
  },
  itemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemPrice: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#C8102E",
  },
  itemCurrency: {
    fontSize: scale(11),
    fontWeight: "600",
    color: "#999",
  },
  addToCartBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(8),
    gap: scale(4),
  },
  addToCartText: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "#9b1917",
  },
  emptyScreen: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(40),
  },
  emptyIconWrap: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(8),
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: scale(14),
    color: "#aaa",
    textAlign: "center",
    lineHeight: scale(20),
  },
  bottomSpacer: {
    height: verticalScale(20),
  },
});
