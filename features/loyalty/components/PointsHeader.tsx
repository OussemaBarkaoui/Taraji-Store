import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useLoyaltyMe, useSeason } from "../hooks/useLoyalty";
import {
  daysUntilSeasonEnd,
  SEASON_NAME,
} from "../data/seasonConstants";
import { HowToEarn } from "./HowToEarn";
import { pointsHeaderStyles as styles } from "./PointsHeader.styles";

export function PointsHeader() {
  const router = useRouter();
  const { t } = useTranslation();
  const { data, isLoading } = useLoyaltyMe();
  const { data: season } = useSeason();
  const [rulesOpen, setRulesOpen] = useState(false);

  const shimmer = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    if (!isLoading) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isLoading, shimmer]);

  if (isLoading || !data) {
    return (
      <View style={styles.wrap}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{t("loyalty.yourPoints")}</Text>
        </View>
        <Animated.View style={[styles.skelBar, { opacity: shimmer }]} />
        <Animated.View style={[styles.skelSub, { opacity: shimmer }]} />
      </View>
    );
  }

  const { balance, seasonEarned, lifetimeEarned } = data;
  // Hero = current balance, because that's the number the leaderboard now ranks
  // on (Option 2: redeeming lowers your balance AND your rank). seasonEarned and
  // lifetimeEarned are kept as context tiles below.
  const daysLeft = season?.daysRemaining ?? daysUntilSeasonEnd();
  const seasonName = season?.name ?? SEASON_NAME;
  // Between seasons the API returns the last season with isActive=false —
  // the countdown becomes "full time" and redeeming is closed.
  const seasonEnded = !!season && !season.isActive;
  const prizeText = season?.prizeDescription
    ? t("loyalty.prizeWins", { prize: season.prizeDescription })
    : t("loyalty.prizeDefault");

  // Season time progress (for the urgency bar). Only meaningful when the API
  // gives us a real start/end window; otherwise we skip the bar.
  let seasonPct: number | null = null;
  if (season?.startsAt && season?.endsAt) {
    const start = new Date(season.startsAt).getTime();
    const end = new Date(season.endsAt).getTime();
    const now = Date.now();
    if (end > start) {
      seasonPct = Math.min(1, Math.max(0, (now - start) / (end - start)));
    }
  }

  return (
    <>
      <LinearGradient
        colors={["#1c1c1c", "#141414", "#0b0b0b"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.wrap}
      >
        {/* Header */}
        <View style={styles.labelRow}>
          <View style={styles.titleGroup}>
            <Ionicons name="trophy" size={scale(13)} color="#FBBF24" />
            <Text style={styles.label}>{t("loyalty.yourPoints")}</Text>
          </View>
          <TouchableOpacity
            style={styles.infoBtn}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={() => setRulesOpen(true)}
          >
            <Ionicons
              name="information-circle-outline"
              size={scale(18)}
              color="rgba(251,191,36,0.85)"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.seasonName}>{seasonName}</Text>

        {/* Hero — current balance (what the leaderboard ranks on) */}
        <View style={styles.balanceRow}>
          <Text style={styles.balance}>{balance.toLocaleString()}</Text>
          <Text style={styles.pts}>{t("loyalty.pts")}</Text>
        </View>
        <Text style={styles.subtitle}>{t("loyalty.balanceSub")}</Text>

        {/* Stat tiles — context: earned this season + all-time earned */}
        <View style={styles.statRow}>
          <View style={styles.statTile}>
            <Text style={styles.statValue}>
              {seasonEarned.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>{t("loyalty.thisSeason")}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statTile}>
            <Text style={styles.statValue}>
              {lifetimeEarned.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>{t("loyalty.lifetime")}</Text>
          </View>
        </View>

        {/* Season countdown / progress — flips to "full time" once over */}
        <View style={styles.seasonRow}>
          <View style={styles.seasonRowTop}>
            <View style={styles.seasonLabelGroup}>
              <Ionicons
                name={seasonEnded ? "flag" : "time-outline"}
                size={scale(13)}
                color={seasonEnded ? "#f9b418" : "rgba(255,255,255,0.7)"}
              />
              <Text style={styles.seasonLabel}>
                {seasonEnded ? t("loyalty.seasonEnded") : t("loyalty.seasonEnds")}
              </Text>
            </View>
            <View style={styles.countdownPill}>
              <Text style={styles.countdownText}>
                {seasonEnded
                  ? t("loyalty.fullTimePill")
                  : t("loyalty.daysLeft", { days: daysLeft })}
              </Text>
            </View>
          </View>
          {seasonPct !== null && (
            <View style={styles.track}>
              <View
                style={[styles.fill, { width: `${Math.round(seasonPct * 100)}%` }]}
              />
            </View>
          )}
        </View>

        {/* Prize callout */}
        <View style={styles.prizeRow}>
          <Text style={styles.prizeIcon}>🏆</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.prizeTitle}>{t("loyalty.prizeTitle")}</Text>
            <Text style={styles.prizeText}>{prizeText}</Text>
          </View>
        </View>

        {/* Redeem CTA — spend the balance in the rewards store. Once the
            season is over, redeeming is closed: point to My Coupons instead
            (redeemed codes stay valid 30 days). */}
        <TouchableOpacity
          style={styles.redeemCta}
          activeOpacity={0.85}
          onPress={() =>
            router.push(seasonEnded ? "/my-coupons" : "/rewards")
          }
        >
          <Ionicons
            name={seasonEnded ? "ticket" : "gift"}
            size={scale(15)}
            color="#0b0b0b"
          />
          <Text style={styles.redeemCtaText}>
            {seasonEnded
              ? t("loyalty.viewMyCoupons")
              : t("loyalty.redeemPoints")}
          </Text>
          <Ionicons name="arrow-forward" size={scale(14)} color="#0b0b0b" />
        </TouchableOpacity>
      </LinearGradient>

      <HowToEarn visible={rulesOpen} onClose={() => setRulesOpen(false)} />
    </>
  );
}
