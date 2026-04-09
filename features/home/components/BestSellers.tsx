import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { products } from "@/features/product/data/products";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { bestSellersStyles as styles } from "./BestSellers.styles";

type Props = {
  onPress: (id: string) => void;
};

export default function BestSellers({ onPress }: Props) {
  const best = products.slice(0, 6);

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
