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

// ─── Styles ────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: scale(20), marginTop: verticalScale(22) },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: verticalScale(12) },
  sectionTitle: { fontSize: scale(18), fontWeight: "700", color: COLORS.TEXT },
  sectionSubtitle: { fontSize: scale(11), color: COLORS.MUTED, marginTop: verticalScale(2) },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: COLORS.GOLD },

  podiumCard: { borderRadius: scale(20), overflow: "hidden", elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  arena: { paddingTop: verticalScale(28), paddingHorizontal: scale(10), overflow: "hidden", position: "relative" },
  beam: { position: "absolute", top: 0, bottom: 0, width: scale(70) },
  podiumRow: { flexDirection: "row", alignItems: "flex-end", justifyContent: "center", gap: scale(6) },
  podiumCol: { flex: 1, alignItems: "center" },
  aboveBar: { alignItems: "center", marginBottom: verticalScale(8), gap: verticalScale(3) },
  podName: { fontSize: scale(11), fontWeight: "700", color: COLORS.WHITE, textAlign: "center" },
  podPts: { fontSize: scale(10), fontWeight: "800", letterSpacing: 0.3 },

  ring: { borderWidth: 2.5, alignItems: "center", justifyContent: "center" },
  circle: { alignItems: "center", justifyContent: "center" },
  initials: { fontWeight: "900" },

  listWrap: { backgroundColor: COLORS.BG, padding: scale(12), paddingBottom: scale(6) },
  row: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.WHITE, paddingVertical: verticalScale(10), paddingHorizontal: scale(14), marginBottom: verticalScale(6), borderRadius: scale(14), elevation: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3, position: "relative", overflow: "hidden" },
  rowHighlight: { backgroundColor: COLORS.GOLD_BG, borderWidth: 1.5, borderColor: COLORS.GOLD + "66" },
  leftBar: { position: "absolute", left: 0, top: 0, bottom: 0, width: 4, backgroundColor: COLORS.GOLD, borderTopLeftRadius: scale(14), borderBottomLeftRadius: scale(14) },
  rankWrap: { width: scale(40) },
  rank: { fontSize: scale(12), fontWeight: "800", color: COLORS.MUTED },
  rankGold: { color: COLORS.GOLD },
  avatar: { width: scale(36), height: scale(36), borderRadius: scale(18), backgroundColor: "#f0f0f0", alignItems: "center", justifyContent: "center", marginRight: scale(10), borderWidth: 1.5, borderColor: "transparent" },
  avatarText: { fontSize: scale(12), fontWeight: "900", color: "#777" },
  nameWrap: { flex: 1, flexDirection: "row", alignItems: "center", gap: scale(6) },
  name: { fontSize: scale(13), fontWeight: "700", color: COLORS.TEXT },
  nameGold: { color: COLORS.DARK_RED },
  youPill: { backgroundColor: COLORS.GOLD, borderRadius: scale(4), paddingHorizontal: scale(5), paddingVertical: 1 },
  youText: { fontSize: scale(8), fontWeight: "900", color: COLORS.DARK_RED, letterSpacing: 0.5 },
  trend: { fontSize: scale(10), fontWeight: "700", marginRight: scale(10) },
  ptsWrap: { alignItems: "flex-end" },
  pts: { fontSize: scale(15), fontWeight: "900", color: COLORS.TEXT },
  ptsGold: { color: COLORS.DARK_RED },
  ptLabel: { fontSize: scale(8), color: COLORS.MUTED, fontWeight: "600", letterSpacing: 0.5 },

  divider: { flexDirection: "row", alignItems: "center", marginVertical: verticalScale(8), gap: scale(8) },
  divLine: { flex: 1, height: 1, backgroundColor: "#e0e0e0" },
  divText: { fontSize: scale(9), fontWeight: "800", color: COLORS.GOLD, letterSpacing: 1.5 },
});
