import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

/** Spend threshold (TND) that unlocks free shipping. Server enforces the rule;
 *  this bar is the informational nudge that drives it. */
export const FREE_SHIPPING_THRESHOLD = 200;

type Props = { subtotal: number };

/**
 * Free-shipping progress bar. Fills as the subtotal approaches the threshold
 * and flips to a "unlocked" state once reached.
 */
export function FreeShippingBar({ subtotal }: Props) {
  const { t } = useTranslation();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const qualifies = remaining <= 0;
  const pct = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Ionicons
          name={qualifies ? "checkmark-circle" : "car-outline"}
          size={scale(18)}
          color={qualifies ? "#2e7d32" : "#9b1917"}
        />
        <Text style={styles.text}>
          {qualifies ? (
            <Text style={styles.textBold}>{t("cart.freeShippingUnlocked")}</Text>
          ) : (
            <>
              {t("cart.freeShippingPre")}
              <Text style={styles.textBold}>{remaining.toFixed(2)} TND</Text>
              {t("cart.freeShippingPost")}
            </>
          )}
        </Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${Math.round(pct * 100)}%` },
            qualifies && styles.fillDone,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(14),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(10),
  },
  text: { flex: 1, fontSize: scale(12.5), color: "#444" },
  textBold: { fontWeight: "800", color: "#1a1a1a" },
  track: {
    height: verticalScale(8),
    borderRadius: scale(4),
    backgroundColor: "#eee",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: scale(4),
    backgroundColor: "#f9b418",
  },
  fillDone: { backgroundColor: "#2e7d32" },
});
