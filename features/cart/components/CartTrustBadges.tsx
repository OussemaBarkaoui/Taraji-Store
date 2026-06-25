import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

/** Real-feature trust strip shown directly above the checkout CTA. */
export function CartTrustBadges() {
  const { t } = useTranslation();
  return (
    <View style={styles.bar}>
      <View style={styles.item}>
        <Ionicons name="shield-checkmark" size={scale(15)} color="#2e7d32" />
        <Text style={styles.text}>{t("cart.secureBadge")}</Text>
      </View>
      <View style={styles.item}>
        <Ionicons name="refresh" size={scale(15)} color="#2e7d32" />
        <Text style={styles.text}>{t("cart.returns")}</Text>
      </View>
      <View style={styles.item}>
        <Ionicons name="cash-outline" size={scale(15)} color="#2e7d32" />
        <Text style={styles.text}>{t("cart.cod")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(16),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  item: { flexDirection: "row", alignItems: "center", gap: scale(4) },
  text: { fontSize: scale(10.5), color: "#555", fontWeight: "600" },
});
