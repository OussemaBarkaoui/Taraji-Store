import { useTranslation } from "react-i18next";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { API_BASE_URL } from "@/features/auth/api/client";
import { scale } from "@/shared/utils/responsive";
import { useCollections } from "@/features/collection/hooks/useCollections";
import type { Collection } from "@/features/collection/types";
import { collectionsStyles as styles } from "./Collections.styles";
import CollectionsSkeleton from "./CollectionsSkeleton";

type Props = {
  /** Receives the collection's display name — `/collection/[name]` accepts both name and slug. */
  onPressCollection: (name: string) => void;
};

/**
 * Backend may return `imageUrl` as a relative `/uploads/...` path. RN <Image>
 * needs an absolute URL — prepend the API base if it's not already absolute.
 */
const resolveImageUrl = (url: string): string => {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;
  const base = (API_BASE_URL ?? "").replace(/\/+$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}`;
};

export default function Collections({ onPressCollection }: Props) {
  const { t } = useTranslation();
  const { data: collections = [], isLoading, isError } = useCollections();

  if (isLoading) return <CollectionsSkeleton />;
  // Hide entirely on error or when DB has no active collections yet.
  if (isError || collections.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t("home.collectionsTitle")}</Text>
          <Text style={styles.subtitle}>{t("home.collectionsSub")}</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {collections.map((col: Collection) => {
          const uri = resolveImageUrl(col.imageUrl);
          return (
            <TouchableOpacity
              key={col._id}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => onPressCollection(col.name)}
            >
              {uri ? (
                <Image
                  source={{ uri }}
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
                  <Text style={styles.cardBadgeText}>{t("home.collectionBadge")}</Text>
                </View>
                <Text style={styles.cardTitle}>{col.name}</Text>
                <View style={styles.cardCta}>
                  <Text style={styles.cardCtaText}>{t("home.explore")}</Text>
                  <Ionicons
                    name="arrow-forward"
                    size={scale(14)}
                    color={DARK_RED}
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
