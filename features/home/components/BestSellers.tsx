import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useProducts } from "@/features/product/hooks/useProducts";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import { bestSellersStyles as styles } from "./BestSellers.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

export default function BestSellers({ onPress, onSeeAll }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  // Server-derived from real order data (15-min cached), with newest as a
  // fallback so the section is never empty when no orders exist yet.
  const ranked = useProducts({ sort: "best_sellers", limit: 8 });
  const fallback = useProducts({ sort: "newest", limit: 8 });
  const data =
    ranked.data && ranked.data.items.length > 0 ? ranked.data : fallback.data;
  const best = data?.items ?? [];
  const isLoading = ranked.isLoading && fallback.isLoading;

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
          <Text style={styles.title}>Best Sellers</Text>
          <Text style={styles.subtitle}>Discover our most popular items</Text>
        </View>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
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
            colors={item.colorVariants ? Object.keys(item.colorVariants) : undefined}
            isFavorite={isFavorite(item.id)}
            onPressFavorite={() => handleFavorite(item.id)}
            onPress={() => onPress(item.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
