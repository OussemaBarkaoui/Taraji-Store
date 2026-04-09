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
        <LinearGradient
          colors={["#0d0f14", "#161b2e", "#1a1f35"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.arena}
        >
          {/* Background light beams */}
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <View
              style={[
                styles.beam,
                {
                  left: "18%",
                  backgroundColor: COLORS.SILVER + "12",
                  transform: [{ skewX: "12deg" }],
                },
              ]}
            />
            <View
              style={[
                styles.beam,
                {
                  left: "38%",
                  backgroundColor: COLORS.GOLD + "15",
                  width: scale(100),
                },
              ]}
            />
            <View
              style={[
                styles.beam,
                {
                  right: "14%",
                  backgroundColor: COLORS.BRONZE + "12",
                  transform: [{ skewX: "-12deg" }],
                },
              ]}
            />
          </View>

          <View style={styles.podiumRow}>
            {podiumOrder.map((entry, i) => (
              <View key={entry.rank} style={styles.podiumCol}>
                <View style={styles.aboveBar}>
                  <PodiumAvatar
                    entry={entry}
                    size={podiumAvatarSizes[i]}
                    delay={podiumDelays[i]}
                    ringColor={podiumRingColors[i]}
                    isFirst={i === 1}
                  />
                  <Text style={styles.podName} numberOfLines={1}>
                    {entry.name.split(" ")[0]}
                  </Text>
                  <Text
                    style={[styles.podPts, { color: podiumRingColors[i] }]}
                  >
                    {entry.points.toLocaleString()}
                  </Text>
                </View>
                <PodiumBar
                  height={podiumH[i]}
                  colors={podiumColors[i]}
                  delay={podiumDelays[i]}
                  rank={entry.rank}
                  ringColor={podiumRingColors[i]}
                />
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={styles.listWrap}>
          <Text style={styles.listTitle}>RANKINGS</Text>

          {rest.map((entry, i) => (
            <LeaderRow key={entry.rank} entry={entry} index={i} />
          ))}

          {me && (
            <>
              <View style={styles.divider}>
                <View style={styles.divLine} />
                <View style={styles.divDot} />
                <Text style={styles.divText}>YOUR RANK</Text>
                <View style={styles.divDot} />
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

// ─── Podium Bar ───────────────────────────────────────────────────────────────

function PodiumBar({
  height,
  colors,
  delay,
  rank,
  ringColor,
}: {
  height: number;
  colors: [string, string];
  delay: number;
  rank: number;
  ringColor: string;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.spring(anim, {
        toValue: 1,
        tension: 55,
        friction: 10,
        useNativeDriver: false,
      }),
    ]).start();
  }, [delay]);
  const animH = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, height],
  });

  const rankLabel =
    rank === 1 ? "1st" : rank === 2 ? "2nd" : "3rd";

  return (
    <Animated.View style={[styles.barContainer, { height: animH }]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.barInner}
      >
        <Text
          style={[
            styles.barRankText,
            { color: rank === 1 ? COLORS.HEADER : COLORS.WHITE },
          ]}
        >
          {rank === 1 ? "👑" : rank}
        </Text>
        <Text
          style={[
            styles.barLabel,
            { color: rank === 1 ? COLORS.HEADER + "88" : COLORS.WHITE + "88" },
          ]}
        >
          {rankLabel}
        </Text>
      </LinearGradient>
    </Animated.View>
  );
}

// ─── Podium Avatar ────────────────────────────────────────────────────────────

function PodiumAvatar({
  entry,
  size,
  delay,
  ringColor,
  isFirst,
}: {
  entry: LeaderboardEntry;
  size: number;
  delay: number;
  ringColor: string;
  isFirst: boolean;
}) {
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.spring(pop, {
        toValue: 1,
        tension: 65,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay]);

  return (
    <Animated.View
      style={{ transform: [{ scale: pop }], alignItems: "center" }}
    >
      {isFirst && (
        <View style={styles.crownWrap}>
          <Text style={{ fontSize: scale(16) }}>👑</Text>
        </View>
      )}
      <View
        style={[
          styles.ring,
          {
            width: size + 6,
            height: size + 6,
            borderRadius: (size + 6) / 2,
            borderColor: ringColor,
          },
        ]}
      >
        <View
          style={[
            styles.circle,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: ringColor + "22",
            },
          ]}
        >
          <Text
            style={[
              styles.initials,
              { fontSize: scale(size * 0.3), color: ringColor },
            ]}
          >
            {entry.initials}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

// ─── Leaderboard Row ──────────────────────────────────────────────────────────

function LeaderRow({
  entry,
  index,
}: {
  entry: LeaderboardEntry;
  index: number;
}) {
  const tx = useRef(new Animated.Value(50)).current;
  const op = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * 80),
      Animated.parallel([
        Animated.spring(tx, {
          toValue: 0,
          tension: 70,
          friction: 12,
          useNativeDriver: true,
        }),
        Animated.timing(op, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [index]);

  const isUp = entry.trend === "up";
  const isDown = entry.trend === "down";
  const trendIcon = isUp
    ? "caret-up"
    : isDown
      ? "caret-down"
      : "remove-outline";
  const trendColor = isUp ? "#2e7d32" : isDown ? COLORS.RED : COLORS.MUTED;
  const trendBg = isUp
    ? "#2e7d3215"
    : isDown
      ? COLORS.RED + "15"
      : "#00000008";

  return (
    <Animated.View style={{ transform: [{ translateX: tx }], opacity: op }}>
      <View
        style={[styles.row, entry.isCurrentUser && styles.rowHighlight]}
      >
        {entry.isCurrentUser && <View style={styles.leftBar} />}

        <View
          style={[
            styles.rankWrap,
            entry.isCurrentUser && styles.rankWrapGold,
          ]}
        >
          <Text
            style={[styles.rank, entry.isCurrentUser && styles.rankGold]}
          >
            {entry.rank}
          </Text>
        </View>

        <View
          style={[
            styles.avatar,
            entry.isCurrentUser && styles.avatarHighlight,
          ]}
        >
          <Text
            style={[
              styles.avatarText,
              entry.isCurrentUser && styles.avatarTextHighlight,
            ]}
          >
            {entry.initials}
          </Text>
        </View>

        <View style={styles.nameWrap}>
          <Text
            style={[styles.name, entry.isCurrentUser && styles.nameGold]}
            numberOfLines={1}
          >
            {entry.name}
          </Text>
        </View>

        <View style={[styles.trendWrap, { backgroundColor: trendBg }]}>
          <Ionicons
            name={trendIcon as any}
            size={scale(12)}
            color={trendColor}
          />
        </View>

        {entry.isCurrentUser && (
          <View style={styles.youPill}>
            <Text style={styles.youText}>YOU</Text>
          </View>
        )}

        <View style={styles.ptsWrap}>
          <Text
            style={[styles.pts, entry.isCurrentUser && styles.ptsGold]}
          >
            {entry.points.toLocaleString()}
          </Text>
          <Text style={styles.ptLabel}>PTS</Text>
        </View>
      </View>
    </Animated.View>
  );
}
