import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS, LEADERBOARD } from "@/features/order/data/OrderConstants";
import { LeaderboardEntry } from "@/features/order/types";
import { leaderboardStyles as styles } from "./Leaderboard.styles";

export function Leaderboard() {
  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.filter((e) => e.rank > 3 && !e.isCurrentUser);
  const me = LEADERBOARD.find((e) => e.isCurrentUser);

  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumH = [verticalScale(100), verticalScale(135), verticalScale(72)];
  const podiumColors: [string, string][] = [
    [COLORS.SILVER, COLORS.SILVER + "88"],
    [COLORS.GOLD, COLORS.GOLD + "88"],
    [COLORS.BRONZE, COLORS.BRONZE + "88"],
  ];
  const podiumRingColors = [COLORS.SILVER, COLORS.GOLD, COLORS.BRONZE];
  const podiumDelays = [350, 150, 500];
  const podiumAvatarSizes = [scale(44), scale(54), scale(40)];

  return (
    <View style={styles.wrap}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Loyalty Leaderboard</Text>
          <Text style={styles.sectionSubtitle}>Top collectors this month</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.podiumCard}>
        <LinearGradient colors={["#111", "#1e2235"]} style={styles.arena}>
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <View style={[styles.beam, { left: "18%", backgroundColor: COLORS.SILVER + "18", transform: [{ skewX: "12deg" }] }]} />
            <View style={[styles.beam, { left: "38%", backgroundColor: COLORS.GOLD + "20", width: scale(100) }]} />
            <View style={[styles.beam, { right: "14%", backgroundColor: COLORS.BRONZE + "18", transform: [{ skewX: "-12deg" }] }]} />
          </View>

          <View style={styles.podiumRow}>
            {podiumOrder.map((entry, i) => (
              <View key={entry.rank} style={styles.podiumCol}>
                <View style={styles.aboveBar}>
                  <PodiumAvatar entry={entry} size={podiumAvatarSizes[i]} delay={podiumDelays[i]} ringColor={podiumRingColors[i]} />
                  <Text style={styles.podName} numberOfLines={1}>
                    {entry.name.split(" ")[0]}
                  </Text>
                  <Text style={[styles.podPts, { color: podiumRingColors[i] }]}>{entry.points.toLocaleString()}</Text>
                </View>
                <PodiumBar height={podiumH[i]} colors={podiumColors[i]} delay={podiumDelays[i]} label={String(entry.rank)} />
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={styles.listWrap}>
          {rest.map((entry, i) => (
            <LeaderRow key={entry.rank} entry={entry} index={i} />
          ))}

          {me && (
            <>
              <View style={styles.divider}>
                <View style={styles.divLine} />
                <Text style={styles.divText}>YOUR RANK</Text>
                <View style={styles.divLine} />
              </View>
              <LeaderRow entry={me} index={rest.length + 1} />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

// ─── Leaderboard Subcomponents ─────────────────────────────────────────────

function PodiumBar({ height, colors, delay, label }: { height: number; colors: [string, string]; delay: number; label: string }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([Animated.delay(delay), Animated.spring(anim, { toValue: 1, tension: 55, friction: 10, useNativeDriver: false })]).start();
  }, [delay]);
  const animH = anim.interpolate({ inputRange: [0, 1], outputRange: [0, height] });

  return (
    <Animated.View style={{ height: animH, width: "100%", borderRadius: scale(10), overflow: "hidden" }}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: scale(22), fontWeight: "900", color: label === "1" ? COLORS.HEADER : COLORS.WHITE }}>
          {label === "1" ? "👑" : label}
        </Text>
      </LinearGradient>
    </Animated.View>
  );
}

function PodiumAvatar({ entry, size, delay, ringColor }: { entry: LeaderboardEntry; size: number; delay: number; ringColor: string }) {
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([Animated.delay(delay), Animated.spring(pop, { toValue: 1, tension: 65, friction: 8, useNativeDriver: true })]).start();
  }, [delay]);

  return (
    <Animated.View style={{ transform: [{ scale: pop }], alignItems: "center" }}>
      <View style={[styles.ring, { width: size + 6, height: size + 6, borderRadius: (size + 6) / 2, borderColor: ringColor }]}>
        <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: ringColor + "22" }]}>
          <Text style={[styles.initials, { fontSize: scale(size * 0.3), color: ringColor }]}>{entry.initials}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

function LeaderRow({ entry, index }: { entry: LeaderboardEntry; index: number }) {
  const tx = useRef(new Animated.Value(50)).current;
  const op = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 70),
      Animated.parallel([
        Animated.spring(tx, { toValue: 0, tension: 70, friction: 12, useNativeDriver: true }),
        Animated.timing(op, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]),
    ]).start();
  }, [index]);

  const trendIcon = entry.trend === "up" ? "▲" : entry.trend === "down" ? "▼" : "—";
  const trendColor = entry.trend === "up" ? "#2e7d32" : entry.trend === "down" ? COLORS.RED : COLORS.MUTED;

  return (
    <Animated.View style={{ transform: [{ translateX: tx }], opacity: op }}>
      <View style={[styles.row, entry.isCurrentUser && styles.rowHighlight]}>
        {entry.isCurrentUser && <View style={styles.leftBar} />}
        <View style={styles.rankWrap}>
          <Text style={[styles.rank, entry.isCurrentUser && styles.rankGold]}>#{entry.rank}</Text>
        </View>
        <View style={[styles.avatar, entry.isCurrentUser && { backgroundColor: COLORS.GOLD + "22", borderColor: COLORS.GOLD }]}>
          <Text style={[styles.avatarText, entry.isCurrentUser && { color: COLORS.GOLD }]}>{entry.initials}</Text>
        </View>
        <View style={styles.nameWrap}>
          <Text style={[styles.name, entry.isCurrentUser && styles.nameGold]} numberOfLines={1}>
            {entry.name}
          </Text>
          {entry.isCurrentUser && (
            <View style={styles.youPill}>
              <Text style={styles.youText}>YOU</Text>
            </View>
          )}
        </View>
        <Text style={[styles.trend, { color: trendColor }]}>{trendIcon}</Text>
        <View style={styles.ptsWrap}>
          <Text style={[styles.pts, entry.isCurrentUser && styles.ptsGold]}>{entry.points.toLocaleString()}</Text>
          <Text style={styles.ptLabel}>pts</Text>
        </View>
      </View>
    </Animated.View>
  );
}

