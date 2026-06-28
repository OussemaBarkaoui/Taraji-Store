import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useProducts } from "@/features/product/hooks/useProducts";
import { productColors } from "@/features/product/lib/stock";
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
  const { t } = useTranslation();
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
          <Text style={styles.title}>{t("home.forKids")}</Text>
          <Text style={styles.subtitle}>{t("home.forKidsSub")}</Text>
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
