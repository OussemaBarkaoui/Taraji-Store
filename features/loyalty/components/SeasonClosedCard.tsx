import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { useSeason } from "../hooks/useLoyalty";
import { SEASON_NAME } from "../data/seasonConstants";
import { seasonClosedCardStyles as s } from "./SeasonClosedCard.styles";

/**
 * "Full time" state for the Rewards tab. Shown once the season is over and its
 * grace window has closed — replaces the points card + history entirely so the
 * tab just tells the fan the season ended and points them to their coupons.
 */
export function SeasonClosedCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const { data: season } = useSeason();
  const seasonName = season?.name ?? SEASON_NAME;

  return (
    <View style={s.wrap}>
      <View style={s.iconWrap}>
        <Ionicons name="trophy" size={scale(48)} color="#f9b418" />
        <View style={s.timeBadge}>
          <Ionicons name="flag" size={scale(16)} color="#f9b418" />
        </View>
      </View>

      <Text style={s.title}>{t("loyalty.seasonEndedTitle")}</Text>
      <Text style={s.sub}>
        {t("loyalty.seasonEndedSub", { name: seasonName })}
      </Text>

      <View style={s.divider} />

      <View style={s.noteRow}>
        <Ionicons name="ticket-outline" size={scale(16)} color="#f9b418" />
        <Text style={s.noteText}>{t("loyalty.seasonEndedCouponNote")}</Text>
      </View>

      <TouchableOpacity
        style={s.cta}
        activeOpacity={0.85}
        onPress={() => router.push("/my-coupons")}
        accessibilityRole="button"
        accessibilityLabel={t("loyalty.viewMyCoupons")}
      >
        <Ionicons name="ticket" size={scale(15)} color="#f9b418" />
        <Text style={s.ctaText}>{t("loyalty.viewMyCoupons")}</Text>
      </TouchableOpacity>
    </View>
  );
}
