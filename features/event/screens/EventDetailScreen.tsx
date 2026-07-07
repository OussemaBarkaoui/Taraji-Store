import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import {
  useEvent,
  useEventLeaderboard,
} from "@/features/event/hooks/useEvents";
import {
  competitionLabel,
  eventPhase,
  formatCountdown,
} from "@/features/event/lib/phase";
import { eventDetailStyles as s } from "./EventDetailScreen.styles";

export default function EventDetailScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { data: event, isLoading } = useEvent(slug);
  const { data: leaderboard = [] } = useEventLeaderboard(event?._id);

  // Tick every minute for the live countdown.
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!event) return;
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, [event]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  };

  if (isLoading) {
    return (
      <View
        style={[
          s.screen,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#9b1917" />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={s.screen}>
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Ionicons name="alert-circle-outline" size={scale(40)} color="#ccc" />
          <Text
            style={{
              marginTop: scale(8),
              color: "#888",
              fontSize: scale(13),
            }}
          >
            {t("events.notFound")}
          </Text>
          <TouchableOpacity
            style={{ marginTop: scale(14) }}
            onPress={handleBack}
          >
            <Text
              style={{ color: "#9b1917", fontSize: scale(13), fontWeight: "700" }}
            >
              ← {t("events.goBack")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const phase = eventPhase(event);
  const isEnded = phase === "ended";

  // Split the leaderboard into a Top 5 + the current user's row if outside top 5.
  const top = leaderboard.slice(0, 5);
  const meEntry = leaderboard.find((e) => e.isCurrentUser);
  const meOutsideTop = meEntry && meEntry.rank > 5 ? meEntry : null;

  return (
    <View style={s.screen}>
      {/* ── Hero ── */}
      <LinearGradient
        colors={["#9b1917", "#5a0e0c", "#0d0d0d"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.hero}
      >
        <View style={s.heroTopRow}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#f9b418" />
          </TouchableOpacity>
          <View style={s.compChip}>
            <Ionicons name="trophy" size={scale(11)} color="#f9b418" />
            <Text style={s.compChipText}>
              {competitionLabel(event.competition)}
            </Text>
          </View>
        </View>

        <Text style={s.heroTitle}>{event.name}</Text>
        <View style={s.matchupRow}>
          <Text style={s.team}>Espérance</Text>
          <Text style={s.vsLabel}>VS</Text>
          <Text style={s.team}>{event.opponent}</Text>
        </View>

        {isEnded ? (
          <View style={s.endedBadge}>
            <Text style={s.endedBadgeText}>{t("events.eventEnded")}</Text>
          </View>
        ) : (
          <View style={s.heroStatRow}>
            <View style={s.statCard}>
              <Text style={s.statLabel}>{t("events.kickoffIn")}</Text>
              <Text style={s.statValue}>{formatCountdown(event.kickoffDate, event.kickoffTime, t)}</Text>
            </View>
            <View style={s.statCard}>
              <Text style={s.statLabel}>{t("events.points")}</Text>
              <Text style={[s.statValue, s.statValueGold]}>
                {t("events.multiplierActive", { mult: event.pointsMultiplier })}
              </Text>
            </View>
          </View>
        )}
      </LinearGradient>

      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Event Leaderboard ── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons name="podium" size={scale(16)} color="#9b1917" />
            <Text style={s.cardTitle}>
              {isEnded
                ? t("events.finalStandings")
                : t("events.eventLeaderboard")}
            </Text>
          </View>

          {top.map((entry) => {
            const isTop3 = entry.rank <= 3;
            const isMe = entry.isCurrentUser;
            return (
              <View
                key={entry.userId}
                style={[s.lbRow, isMe && s.lbRowMe]}
              >
                <View
                  style={[
                    s.rankWrap,
                    isTop3 && s.rankWrapTop3,
                    isMe && s.rankWrapMe,
                  ]}
                >
                  <Text
                    style={[
                      s.rankText,
                      isTop3 && s.rankTextTop3,
                      isMe && s.rankTextMe,
                    ]}
                  >
                    {entry.rank}
                  </Text>
                </View>
                <Text style={[s.lbName, isMe && s.lbNameMe]} numberOfLines={1}>
                  {entry.firstName} {entry.lastNameInitial}
                </Text>
                <Text style={s.lbPts}>
                  {t("events.pts", { points: entry.points.toLocaleString() })}
                </Text>
              </View>
            );
          })}

          {meOutsideTop && (
            <View style={[s.lbRow, s.lbRowMe]}>
              <View style={[s.rankWrap, s.rankWrapMe]}>
                <Text style={[s.rankText, s.rankTextMe]}>
                  {meOutsideTop.rank}
                </Text>
              </View>
              <Text style={[s.lbName, s.lbNameMe]}>
                {meOutsideTop.firstName} {meOutsideTop.lastNameInitial}{" "}
                {t("events.you")}
              </Text>
              <Text style={s.lbPts}>
                {t("events.pts", {
                  points: meOutsideTop.points.toLocaleString(),
                })}
              </Text>
            </View>
          )}
        </View>

        {/* ── Prizes ── */}
        <View style={s.card}>
          <View style={s.cardHeaderRow}>
            <Ionicons name="gift" size={scale(16)} color="#9b1917" />
            <Text style={s.cardTitle}>{t("events.prizes")}</Text>
          </View>
          <Text style={s.prizeText}>{event.prizeDescription}</Text>
        </View>

        {/* ── Pinned collection ── */}
        {event.collectionSlug && !isEnded && (
          <View style={s.card}>
            <View style={s.cardHeaderRow}>
              <Ionicons name="flame" size={scale(16)} color="#9b1917" />
              <Text style={s.cardTitle}>{t("events.matchDayCollection")}</Text>
            </View>
            <Text style={s.prizeText}>
              {t("events.collectionBlurb", {
                edition:
                  event.opponent === "Club Africain"
                    ? t("events.derby")
                    : t("events.match"),
                mult: event.pointsMultiplier,
              })}
            </Text>
            <TouchableOpacity
              style={s.collectionCta}
              onPress={() =>
                router.push({
                  pathname: "/collection/[name]",
                  params: { name: event.collectionSlug! },
                })
              }
            >
              <Text style={s.collectionCtaText}>{t("events.shopCollection")}</Text>
              <Ionicons name="arrow-forward" size={scale(13)} color="#9b1917" />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
