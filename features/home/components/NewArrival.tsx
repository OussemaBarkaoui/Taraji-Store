import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useProducts } from "@/features/product/hooks/useProducts";
import { productColors } from "@/features/product/lib/stock";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import { newArrivalStyles as styles } from "./NewArrival.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

export default function NewArrival({ onPress, onSeeAll }: Props) {
  const { t } = useTranslation();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  // "Newest 4 products by createdAt" — server-side derived, no flags needed.
  const { data, isLoading } = useProducts({ sort: "newest", limit: 4 });
  const best = data?.items ?? [];

  const handleFavorite = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t("home.newArrival")}</Text>
          <Text style={styles.subtitle}>{t("home.newArrivalSub")}</Text>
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
              <ProductCardSkeleton key={`na-sk-${i}`} />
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
