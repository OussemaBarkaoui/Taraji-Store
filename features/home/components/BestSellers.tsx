import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { products } from "@/features/product/data/products";
import { useFavorites } from "@/features/favorites/context/FavoritesContext";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { scale } from "@/shared/utils/responsive";
import { bestSellersStyles as styles } from "./BestSellers.styles";

type Props = {
  onPress: (id: string) => void;
};

export default function BestSellers({ onPress }: Props) {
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
          <Text style={styles.subtitle}>Most loved by fans</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {best.map((item, i) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => onPress(item.id)}
            activeOpacity={0.88}
          >
            <TouchableOpacity
              style={styles.heartBtn}
              onPress={() => handleFavorite(item.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isFavorite(item.id) ? "heart" : "heart-outline"}
                size={scale(20)}
                color={isFavorite(item.id) ? GOLD : "#fff"}
              />
            </TouchableOpacity>
            <View style={[styles.rank, i < 3 && { backgroundColor: GOLD }]}>
              <Text style={[styles.rankText, i < 3 && { color: DARK_RED }]}>
                #{i + 1}
              </Text>
            </View>
            <Image
              source={{ uri: item.heroImage }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{item.price.toFixed(2)}</Text>
                <Text style={styles.currency}> TND</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
