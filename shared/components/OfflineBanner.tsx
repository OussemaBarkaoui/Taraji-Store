import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { scale, verticalScale } from "@/shared/utils/responsive";

/**
 * Subtle strip shown when the network/backend is unreachable but we're
 * rendering data from the persisted cache. Screens render this only when
 * `isError && hasCachedData` — never when there's no data to fall back to
 * (the screen's normal empty/error state handles that case).
 */
export default function OfflineBanner() {
  const { t } = useTranslation();
  return (
    <View style={styles.wrap}>
      <Ionicons name="cloud-offline-outline" size={scale(13)} color="#8a6d00" />
      <Text style={styles.text}>{t("common.offline")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    backgroundColor: "rgba(249,180,24,0.16)",
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
  },
  text: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "#8a6d00",
    letterSpacing: 0.3,
  },
});
