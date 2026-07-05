import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { scale } from "@/shared/utils/responsive";
import { useProduct } from "@/features/product/hooks/useProducts";
import { stockLabelText } from "@/features/product/lib/stock";
import type { Product } from "@/features/product/types";
import { FavoriteCardStyles } from "./FavoriteCard.styles";
import { FavoritesScreenStyles } from "../screens/FavoritesScreen.styles";

type Props = {
  productId: string;
  // Pre-hydrated product when the parent has already fetched it (preferred).
  // Falls back to a per-card useProduct fetch if absent.
  product?: Product;
  onRemove: (id: string) => void;
  onNavigate: (id: string) => void;
};

export default function FavoriteCard({
  productId,
  product: productProp,
  onRemove,
  onNavigate,
}: Props) {
  const { t } = useTranslation();
  const { data: fetched } = useProduct(productProp ? undefined : productId);
  const product = productProp ?? fetched;
  if (!product) return null;

  return (
    <View style={FavoriteCardStyles.favoriteItem}>
      <TouchableOpacity
        onPress={() => onNavigate(productId)}
        activeOpacity={0.8}
      >
        <Image
          source={product.thumbnail}
          style={FavoriteCardStyles.itemImage}
          contentFit="cover"
          transition={150}
          cachePolicy="memory-disk"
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
                {stockLabelText(product.stockLabel, t)}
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
            
            <Text style={FavoriteCardStyles.addToCartText}>
              View
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}