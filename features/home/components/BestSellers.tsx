import { useTranslation } from "react-i18next";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useProducts } from "@/features/product/hooks/useProducts";
import { productColors } from "@/features/product/lib/stock";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import { bestSellersStyles as styles } from "./BestSellers.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

export default function BestSellers({ onPress, onSeeAll }: Props) {
  const { t } = useTranslation();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  // Server-derived from real order data (15-min cached). No newest fallback:
  // if nothing has sold yet, these are genuinely no best sellers and we hide
  // the whole section rather than passing off newest products as best sellers.
  const { data, isLoading } = useProducts({ sort: "best_sellers", limit: 8 });
  const best = data?.items ?? [];

  const handleFavorite = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  // No best sellers yet → hide the section entirely until products start selling.
  if (!isLoading && best.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t("home.bestSellers")}</Text>
          <Text style={styles.subtitle}>{t("home.bestSellersSub")}</Text>
        </View>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>{t("common.seeAll")}</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {isLoading && best.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={`bs-sk-${i}`} />
            ))
          : best.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            price={item.price}
            oldPrice={item.originalPrice}
            currency={item.currency}
            imageUri={item.thumbnail}
            badge={item.badge === "New" ? "new" : undefined}
            stockLabel={item.stockLabel}
            colors={productColors(item)}
            isFavorite={isFavorite(item.id)}
            onPressFavorite={() => handleFavorite(item.id)}
            onPress={() => onPress(item.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
