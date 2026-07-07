import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useActiveEvent } from "@/features/event/hooks/useEvents";
import {
  competitionLabel,
  formatCountdown,
} from "@/features/event/lib/phase";
import { eventBannerStyles as styles } from "./EventBanner.styles";

/**
 * Match-event hero banner for the home screen. Hidden when no event is in
 * its live window. Live countdown ticks every minute. Tap → event detail.
 */
export default function EventBanner() {
  const router = useRouter();
  const { t } = useTranslation();
  const event = useActiveEvent();

  // Re-render every minute so the countdown updates without spamming RAF.
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!event) return;
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, [event]);

  if (!event) return null;

  const countdown = formatCountdown(event.kickoffDate, event.kickoffTime, t);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() =>
        router.push({
          pathname: "/event/[slug]",
          params: { slug: event.slug },
        })
      }
      style={styles.wrap}
    >
      <LinearGradient
        colors={["#9b1917", "#5a0e0c", "#0d0d0d"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Top row — competition badge + 2× pill */}
        <View style={styles.topRow}>
          <View style={styles.competitionBadge}>
            <Ionicons name="trophy" size={scale(11)} color="#f9b418" />
            <Text style={styles.competitionText}>
              {competitionLabel(event.competition)}
            </Text>
          </View>
          <View style={styles.multiplierPill}>
            <Ionicons name="flash" size={scale(12)} color="#9b1917" />
            <Text style={styles.multiplierText}>
              {t("events.pointsBadge", { mult: event.pointsMultiplier })}
            </Text>
          </View>
        </View>

        {/* Title + matchup */}
        <Text style={styles.title} numberOfLines={1}>
          {event.name}
        </Text>
        <View style={styles.matchupRow}>
          <Text style={styles.opponentText}>Espérance</Text>
          <Text style={styles.vsText}>VS</Text>
          <Text style={styles.opponentText}>{event.opponent}</Text>
        </View>

        {/* Bottom row — countdown + CTA */}
        <View style={styles.bottomRow}>
          <View style={styles.countdownWrap}>
            <Ionicons
              name="time"
              size={scale(14)}
              color="rgba(249, 180, 24, 0.85)"
              style={styles.countdownIcon}
            />
            <View>
              <Text style={styles.countdownLabel}>{t("events.kickoffIn")}</Text>
              <Text style={styles.countdownValue}>{countdown}</Text>
            </View>
          </View>
          <View style={styles.cta}>
            <Text style={styles.ctaText}>{t("events.viewEvent")}</Text>
            <Ionicons name="arrow-forward" size={scale(13)} color="#9b1917" />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}
