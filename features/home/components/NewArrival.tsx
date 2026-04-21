import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { products } from "@/features/product/data/products";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import ProductCard from "@/features/product/components/ProductCard";
import { newArrivalStyles as styles } from "./NewArrival.styles";

type Props = {
  onPress: (id: string) => void;
  onSeeAll?: () => void;
};

export default function NewArrival({ onPress, onSeeAll }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const NEW_ARRIVAL_IDS = ["33209", "31295", "30654", "29723"];
  const best = NEW_ARRIVAL_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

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
          <Text style={styles.title}>New Arrival</Text>
          <Text style={styles.subtitle}>Check out our latest arrivals</Text>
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
