import { Image, ImageSourcePropType, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { scale } from "@/shared/utils/responsive";
import { collectionsStyles as styles } from "./Collections.styles";

type Collection = {
  name: string;
  // TODO: replace `undefined` with a require("@/assets/collections/...") image
  image: ImageSourcePropType | undefined;
};

const COLLECTIONS: Collection[] = [
  { name: "Afro Collection", image: { uri: "https://taraji-store.com/wp-content/uploads/2026/03/KAPPA-AFRO-38.jpg.jpeg" } },
  { name: "107 Anniversary", image: { uri: "https://taraji-store.com/wp-content/uploads/2025/11/e59384c6-c167-49cd-97ab-e163f748f0d1.jpeg" } },
  { name: "Hardcore Collection", image: { uri: "https://taraji-store.com/wp-content/uploads/2025/11/e59384c6-c167-49cd-97ab-e163f748f0d1.jpeg" } },
  { name: "Winter Collection", image: { uri: "https://taraji-store.com/wp-content/uploads/2026/03/KAPPA-AFRO-38.jpg.jpeg" } },
  { name: "Training Collection", image: { uri: "https://taraji-store.com/wp-content/uploads/2026/03/KAPPA-AFRO-38.jpg.jpeg" } },
];

type Props = {
  onPressCollection: (collectionName: string) => void;
};

export default function Collections({ onPressCollection }: Props) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Collections du moment</Text>
          <Text style={styles.subtitle}>
            Explore our curated collections
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {COLLECTIONS.map((col) => (
          <TouchableOpacity
            key={col.name}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => onPressCollection(col.name)}
          >
            {col.image ? (
              <Image
                source={col.image}
                style={styles.cardImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.cardImagePlaceholder} />
            )}
            <View style={styles.cardOverlay} />
            <View style={styles.cardGradientStrip}>
              <View style={styles.cardGradientLayer1} />
            </View>

            <View style={styles.cardContent}>
              <View style={styles.cardBadge}>
                <Ionicons name="sparkles" size={scale(12)} color={GOLD} />
                <Text style={styles.cardBadgeText}>Collection</Text>
              </View>
              <Text style={styles.cardTitle}>{col.name}</Text>
              <View style={styles.cardCta}>
                <Text style={styles.cardCtaText}>Explore</Text>
                <Ionicons
                  name="arrow-forward"
                  size={scale(14)}
                  color={DARK_RED}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
