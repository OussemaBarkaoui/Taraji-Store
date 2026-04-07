import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { products } from "@/features/product/data/products";
import { FavoriteCardStyles } from "./FavoriteCard.styles";
import { FavoritesScreenStyles } from "../screens/FavoritesScreen.styles";

type Props = {
  productId: string;
  onRemove: (id: string) => void;
  onNavigate: (id: string) => void;
};

export default function FavoriteCard({
  productId,
  onRemove,
  onNavigate,
}: Props) {
  const product = products.find((p) => p.id === productId);
  if (!product) return null;

  return (
    <View style={FavoriteCardStyles.favoriteItem}>
      <TouchableOpacity
        onPress={() => onNavigate(productId)}
        activeOpacity={0.8}
      >
        <Image
          source={{ uri: product.heroImage }}
          style={FavoriteCardStyles.itemImage}
        />
      </TouchableOpacity>

      <View style={FavoriteCardStyles.itemDetails}>
        <View style={FavoriteCardStyles.itemTopRow}>
          <View style={FavoriteCardStyles.itemTitleWrap}>
            <Text
              style={FavoriteCardStyles.itemTitle}
              numberOfLines={2}
            >
              {product.title}
            </Text>

            {product.stockLabel && (
              <Text style={FavoriteCardStyles.stockLabel}>
                {product.stockLabel}
              </Text>
            )}
          </View>

          <TouchableOpacity
            onPress={() => onRemove(productId)}
          >
            <Ionicons
              name="heart"
              size={scale(20)}
              color="#C8102E"
            />
          </TouchableOpacity>
        </View>

        <View style={FavoriteCardStyles.itemFooter}>
          <Text style={FavoriteCardStyles.itemPrice}>
            {product.price.toFixed(2)}{" "}
            <Text style={FavoriteCardStyles.itemCurrency}>
              {product.currency}
            </Text>
          </Text>

          <TouchableOpacity
            style={FavoriteCardStyles.addToCartBtn}
            onPress={() => onNavigate(productId)}
          >
            <Ionicons
              name="cart"
              size={scale(16)}
              color="#fff"
            />
            <Text style={FavoriteCardStyles.addToCartText}>
              View
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}