import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import type { RecommendedProduct } from "@/features/product/types";

type Props = {
  items: RecommendedProduct[];
  /** id of the item currently being added (shows a spinner), or null. */
  addingId: string | null;
  onAdd: (p: RecommendedProduct) => void;
  onOpen: (id: string) => void;
};

/** "Frequently bought together" upsell rail with one-tap quick-add. */
export function CartUpsells({ items, addingId, onAdd, onOpen }: Props) {
  const { t } = useTranslation();
  if (items.length === 0) return null;
  const anyAdding = addingId !== null;

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{t("cart.frequentlyBought")}</Text>
      {items.map((p) => {
        const busy = addingId === p.id;
        const hasOld = !!p.originalPrice && p.originalPrice > p.price;
        return (
          <TouchableOpacity
            key={p.id}
            style={styles.card}
            activeOpacity={0.8}
            disabled={anyAdding}
            onPress={() => onOpen(p.id)}
          >
            <Image source={{ uri: p.thumbnail }} style={styles.image} resizeMode="cover" />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {p.title}
              </Text>
              <Text style={styles.copurchase}>
                {t("cart.alsoBought", { pct: Math.round(p.coPurchasePct ?? 0) })}
              </Text>
              <View style={styles.priceRow}>
                {hasOld && (
                  <Text style={styles.oldPrice}>{p.originalPrice!.toFixed(2)}</Text>
                )}
                <Text style={styles.price}>
                  {p.price.toFixed(2)} {p.currency}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.addBtn, anyAdding && !busy && styles.addBtnDim]}
              activeOpacity={0.85}
              disabled={anyAdding}
              onPress={() => onAdd(p)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              {busy ? (
                <ActivityIndicator size="small" color="#9b1917" />
              ) : (
                <Ionicons name="add" size={scale(20)} color="#f9b418" />
              )}
            </TouchableOpacity>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: verticalScale(14) },
  heading: {
    fontSize: scale(13),
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: verticalScale(10),
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(10),
    marginBottom: verticalScale(8),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  image: {
    width: scale(52),
    height: scale(52),
    borderRadius: scale(10),
    backgroundColor: "#f2f2f2",
    marginRight: scale(12),
  },
  info: { flex: 1 },
  title: { fontSize: scale(12.5), fontWeight: "700", color: "#1a1a1a" },
  copurchase: {
    fontSize: scale(10.5),
    color: "#2e7d32",
    fontWeight: "700",
    marginTop: verticalScale(2),
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    marginTop: verticalScale(4),
  },
  oldPrice: {
    fontSize: scale(11),
    color: "#aaa",
    textDecorationLine: "line-through",
  },
  price: { fontSize: scale(13), fontWeight: "900", color: "#9b1917" },
  addBtn: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    backgroundColor: "#9b1917",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: scale(10),
  },
  addBtnDim: { opacity: 0.4 },
});
