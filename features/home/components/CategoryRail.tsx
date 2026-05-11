import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { CATEGORY_TREE } from "@/features/category/data/categoryTree";
import { categoryRailStyles as styles } from "./CategoryRail.styles";

/**
 * Horizontal rail of large gradient cards for the 5 top-level category
 * groups. Tapping a card routes to /category/[label] with that group
 * pre-selected.
 *
 * Replaces the old flat CATEGORIES chip row.
 */
export default function CategoryRail() {
  const router = useRouter();

  return (
    <View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Shop by Category</Text>
          <Text style={styles.subtitle}>Browse our collections</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {CATEGORY_TREE.map((cat) => (
          <TouchableOpacity
            key={cat.name}
            activeOpacity={0.85}
            onPress={() =>
              router.push({
                pathname: "/category/[label]",
                params: { label: cat.name },
              })
            }
            style={styles.cardWrap}
          >
            <LinearGradient
              colors={[cat.color, cat.color + "BB", "#0b0b0b"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <View style={styles.iconBubble}>
                <Ionicons name={cat.icon} size={scale(22)} color="#fff" />
              </View>
              <View style={{ flex: 1 }} />
              <Text style={styles.cardCount}>
                {cat.subcategories.length}+ items
              </Text>
              <Text style={styles.cardName} numberOfLines={2}>
                {cat.name}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
