import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useCategoryTree } from "@/features/category/hooks/useCategoryTree";
import CategoryRailSkeleton from "./CategoryRailSkeleton";
import { categoryRailStyles as styles } from "./CategoryRail.styles";

/**
 * Horizontal rail of large gradient cards for the top-level category groups.
 * Tapping a card routes to /category/[label] with that group pre-selected.
 *
 * Data is fetched live from `GET /categories/tree`. The rail renders nothing
 * while loading or on error — the home screen stays usable.
 */
export default function CategoryRail() {
  const router = useRouter();
  const { t } = useTranslation();
  const { data, isLoading, isError } = useCategoryTree();
  const topLevels = data?.items ?? [];

  // Show skeleton while loading, hide entirely on error / truly empty.
  if (isLoading) return <CategoryRailSkeleton />;
  if (isError || topLevels.length === 0) return null;

  return (
    <View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t("home.shopByCategory")}</Text>
          <Text style={styles.subtitle}>{t("home.browseCollections")}</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {topLevels.map((cat) => {
          const color = cat.color ?? "#1a1a1a";
          return (
            <TouchableOpacity
              key={cat._id}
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
                colors={[color, color + "BB", "#0b0b0b"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <View style={styles.iconBubble}>
                  {cat.icon ? (
                    <Ionicons name={cat.icon} size={scale(22)} color="#fff" />
                  ) : null}
                </View>
                <View style={{ flex: 1 }} />
                <Text style={styles.cardCount}>
                  {t("home.itemsCount", { count: cat.children.length })}
                </Text>
                <Text style={styles.cardName} numberOfLines={2}>
                  {cat.name}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
