import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { useLoyaltyMe, useSeason } from "../hooks/useLoyalty";
import { daysUntilSeasonEnd } from "../data/seasonConstants";
import { HowToEarn } from "./HowToEarn";
import { pointsHeaderStyles as styles } from "./PointsHeader.styles";

export function PointsHeader() {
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
          <Text style={styles.label}>POINTS BALANCE</Text>
        </View>
        <Animated.View style={[styles.skelBar, { opacity: shimmer }]} />
        <Animated.View style={[styles.skelSub, { opacity: shimmer }]} />
      </View>
    );
  }

  const { balance, seasonEarned, lifetimeEarned } = data;
  // Prefer the API-driven season (seasonEarned + countdown). If the API hasn't
  // responded yet OR the seasonEarned is zero (e.g. backend hasn't seeded a
  // season), fall back to lifetime earned + the local countdown constant so
  // the UI is never blank or showing 0 misleadingly.
  const earnedThisSeason = seasonEarned > 0 ? seasonEarned : lifetimeEarned;
  const daysLeft = season?.daysRemaining ?? daysUntilSeasonEnd();
  const prizeText = season?.prizeDescription
    ? `The top collector wins ${season.prizeDescription}.`
    : "The top collector wins an exclusive gift from Taraji Store.";

  return (
    <>
      <View style={styles.wrap}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>SEASON POINTS</Text>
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

        <View style={styles.balanceRow}>
          <Text style={styles.balance}>{balance.toLocaleString()}</Text>
          <Text style={styles.pts}>PTS</Text>
        </View>
        <Text style={styles.subtitle}>
          EARNED {earnedThisSeason.toLocaleString()} THIS SEASON
        </Text>

        <View style={styles.prizeRow}>
          <Text style={styles.prizeIcon}>🏆</Text>
          <View style={{ flex: 1 }}>
            <View style={styles.prizeTitleRow}>
              <Text style={styles.prizeTitle}>End-of-Season Prize</Text>
              <View style={styles.countdownPill}>
                <Text style={styles.countdownText}>{daysLeft}d LEFT</Text>
              </View>
            </View>
            <Text style={styles.prizeText}>{prizeText}</Text>
          </View>
        </View>
      </View>

      <HowToEarn visible={rulesOpen} onClose={() => setRulesOpen(false)} />
    </>
  );
}
