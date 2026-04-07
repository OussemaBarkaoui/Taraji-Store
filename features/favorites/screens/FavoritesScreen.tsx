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
import { FavoritesScreenStyles } from "./FavoritesScreen.styles";
import FavoriteCard from "../components/FavoriteCard";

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
    setFavorites((prev) => prev.filter((item) => item.productId !== productId));
  };

  const navigateToProduct = (id: string) => {
    router.push({ pathname: "/product/[id]", params: { id } });
  };

  return (
    <View style={FavoritesScreenStyles.screen}>
      <View style={FavoritesScreenStyles.header}>
        <View style={FavoritesScreenStyles.headerTop}>
          <Text style={FavoritesScreenStyles.headerTitle}>My Favorites</Text>
          <View style={FavoritesScreenStyles.headerActions}>
            <View style={FavoritesScreenStyles.headerBadge}>
              <Text style={FavoritesScreenStyles.headerBadgeText}>
                {favorites.length} {favorites.length === 1 ? "item" : "items"}
              </Text>
            </View>
            <TouchableOpacity
              style={FavoritesScreenStyles.cartBtn}
              onPress={navigateToCart}
            >
              <Ionicons name="cart-outline" size={scale(20)} color="#fff" />
              {cartItemCount > 0 && (
                <View style={FavoritesScreenStyles.cartBadge}>
                  <Text style={FavoritesScreenStyles.cartBadgeText}>
                    {cartItemCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {favorites.length === 0 ? (
        <View style={FavoritesScreenStyles.emptyScreen}>
          <View style={FavoritesScreenStyles.emptyIconWrap}>
            <Ionicons name="heart-outline" size={scale(64)} color="#ddd" />
          </View>
          <Text style={FavoritesScreenStyles.emptyTitle}>
            Your Favorites is Empty
          </Text>
          <Text style={FavoritesScreenStyles.emptySubtitle}>
            Add your favorite Taraji gear to your wishlist
          </Text>
        </View>
      ) : (
        <ScrollView
          style={FavoritesScreenStyles.scrollArea}
          contentContainerStyle={FavoritesScreenStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {favorites.map((item) => (
            <FavoriteCard
              key={item.productId}
              productId={item.productId}
              onRemove={removeFavorite}
              onNavigate={navigateToProduct}
            />
          ))}

          <View style={FavoritesScreenStyles.bottomSpacer} />
        </ScrollView>
      )}
    </View>
  );
}
