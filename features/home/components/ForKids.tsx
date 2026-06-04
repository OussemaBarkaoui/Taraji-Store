import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useProducts } from "@/features/product/hooks/useProducts";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import { forKidsStyles as styles } from "./ForKids.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

/**
 * "For Kids" home rail. Kids products carry an explicit `"Kids"` category, so
 * a single `categories=Kids` filter returns exactly the kids catalog.
 *
 * We deliberately do NOT expand the `Kids & Babies` taxonomy to its leaf names:
 * those leaves (e.g. "T-Shirts & Polos", "Jackets & Puffer Jackets") are shared
 * with the adult Teamwear/Fashion branches, so an OR-match on leaf names leaks
 * adult products in. The single "Kids" tag avoids that collision.
 */
export default function ForKids({ onPress, onSeeAll }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const { data, isLoading } = useProducts({
    categories: ["Kids"],
    limit: 200,
  });
  const best = data?.items ?? [];

  const handleFavorite = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  // Hide the rail entirely once we know there are no kids products.
  if (!isLoading && best.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>For Kids</Text>
          <Text style={styles.subtitle}>
            Discover our collection for little ones
          </Text>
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
              <ProductCardSkeleton key={`fk-sk-${i}`} />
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
                colors={
                  item.colorVariants
                    ? Object.keys(item.colorVariants)
                    : undefined
                }
                isFavorite={isFavorite(item.id)}
                onPressFavorite={() => handleFavorite(item.id)}
                onPress={() => onPress(item.id)}
              />
            ))}
      </ScrollView>
    </View>
  );
}
