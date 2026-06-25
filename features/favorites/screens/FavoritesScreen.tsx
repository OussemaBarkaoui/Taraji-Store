import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/features/cart/context/CartContext";
import {
  favoritesKey,
  useFavorites,
} from "@/features/favorites/context/FavoritesContext";
import { favoritesApi } from "@/features/favorites/api/favorites.api";
import { useAuthStore } from "@/features/auth/store/authStore";
import { FavoritesScreenStyles } from "./FavoritesScreen.styles";
import FavoriteCard from "../components/FavoriteCard";

export default function FavoritesScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { favorites, removeFavorite } = useFavorites();
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Backend hydrates products in `GET /favorites` — reuse the same cached
  // query the useFavorites hook populates instead of doing a second lookup.
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  const { data } = useQuery({
    queryKey: favoritesKey,
    queryFn: () => favoritesApi.list(),
    enabled: hasToken,
    staleTime: 1000 * 60,
  });
  const productMap = new Map((data?.products ?? []).map((p) => [p.id, p]));

  const navigateToCart = () => {
    router.push("/(tabs)/cart");
  };

  const navigateToProduct = (id: string) => {
    router.push({ pathname: "/product/[id]", params: { id } });
  };

  return (
    <View style={FavoritesScreenStyles.screen}>
      <View style={FavoritesScreenStyles.header}>
        <View style={FavoritesScreenStyles.headerTop}>
          <Text style={FavoritesScreenStyles.headerTitle}>{t("favorites.title")}</Text>
          <View style={FavoritesScreenStyles.headerActions}>
            <View style={FavoritesScreenStyles.headerBadge}>
              <Text style={FavoritesScreenStyles.headerBadgeText}>
                {t("cart.item", { count: favorites.length })}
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
            {t("favorites.emptyTitle")}
          </Text>
          <Text style={FavoritesScreenStyles.emptySubtitle}>
            {t("favorites.emptySubtitle")}
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.productId}
          style={FavoritesScreenStyles.scrollArea}
          contentContainerStyle={FavoritesScreenStyles.scrollContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <FavoriteCard
              productId={item.productId}
              product={productMap.get(item.productId)}
              onRemove={removeFavorite}
              onNavigate={navigateToProduct}
            />
          )}
          ListFooterComponent={<View style={FavoritesScreenStyles.bottomSpacer} />}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={5}
          removeClippedSubviews
        />
      )}
    </View>
  );
}
