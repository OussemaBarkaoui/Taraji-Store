import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useMemo } from "react";
import { useProducts } from "@/features/product/hooks/useProducts";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { useCategoryTree } from "@/features/category/hooks/useCategoryTree";
import {
  allLeavesForTopLevel,
  findTopLevelByName,
} from "@/features/category/lib/tree";
import ProductCard from "@/features/product/components/ProductCard";
import ProductCardSkeleton from "@/features/product/components/ProductCardSkeleton";
import { forKidsStyles as styles } from "./ForKids.styles";

const KIDS_TOP_LEVEL = "Kids & Babies";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

/**
 * "For Kids" home rail. Filtered by the live `Kids & Babies` top-level
 * category — we expand it to its leaf names and pass them as `categories`
 * to `/products`, which already does OR-match. This stays in sync as the
 * admin edits the taxonomy.
 */
export default function ForKids({ onPress, onSeeAll }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Resolve the "Kids & Babies" top-level → its full set of leaf names.
  const { data: treeData, isLoading: treeLoading } = useCategoryTree();
  const kidsLeaves = useMemo(() => {
    const top = findTopLevelByName(treeData?.items ?? [], KIDS_TOP_LEVEL);
    return top ? allLeavesForTopLevel(top) : [];
  }, [treeData]);

  // Skip the products query until we know which leaves to filter by —
  // otherwise we'd briefly fetch the whole catalog.
  const { data, isLoading: productsLoading } = useProducts(
    kidsLeaves.length > 0
      ? { categories: kidsLeaves, limit: 12 }
      : { limit: 0 },
  );

  const isLoading =
    treeLoading || (kidsLeaves.length > 0 && productsLoading);
  const best = data?.items ?? [];

  const handleFavorite = (id: string) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  // Hide the rail entirely if the live taxonomy doesn't have a Kids top-level.
  if (!treeLoading && kidsLeaves.length === 0) return null;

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
