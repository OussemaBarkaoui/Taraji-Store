import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { products } from "@/features/product/data/products";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import { bestSellersStyles as styles } from "./BestSellers.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

export default function BestSellers({ onPress, onSeeAll }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const best = products.slice(0, 6);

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
        {best.map((item) => (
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
