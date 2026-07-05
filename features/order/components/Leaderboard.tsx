import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { PeriodSelector } from "@/features/loyalty/components/PeriodSelector";
import {
  useLeaderboard,
  useMyRank,
} from "@/features/loyalty/hooks/useLoyalty";
import type {
  LeaderboardApiEntry,
  LoyaltyPeriod,
} from "@/features/loyalty/types/loyalty";
import { leaderboardStyles as styles } from "./Leaderboard.styles";

// JUDGMENT CALL: the API doesn't return a `trend` field, so the trend pill
// has been removed entirely from the row UI. The legacy `LeaderboardEntry`
// type in features/order/types is kept for any remaining mock-data usage.

type DisplayEntry = {
  rank: number;
  name: string;
  initials: string;
  points: number;
  isCurrentUser: boolean;
};

const toDisplay = (e: LeaderboardApiEntry, fallbackName: string): DisplayEntry => {
  const initialChar = e.lastNameInitial.replace(/\./g, "").charAt(0);
  const firstChar = e.firstName.charAt(0);
  // Backend may return empty firstName — fall back gracefully so we never
  // render a leading space, an empty avatar, or an empty podium label.
  const displayFirst = e.firstName.trim() || fallbackName;
  const lastInitial = e.lastNameInitial.endsWith(".")
    ? e.lastNameInitial
    : `${e.lastNameInitial}.`;
  return {
    rank: e.rank,
    name: e.firstName.trim()
      ? `${displayFirst} ${lastInitial}`
      : displayFirst,
    initials: (
      (firstChar || displayFirst.charAt(0)) + initialChar
    ).toUpperCase(),
    points: e.points,
    isCurrentUser: e.isCurrentUser,
  };
};

export function Leaderboard() {
  // Default to "all-time" so the screen is never empty for new users — their
  // signup bonus and any past orders always show. Users can opt into the
  // windowed views via the period selector.
  const { t } = useTranslation();
  const router = useRouter();
  const [period, setPeriod] = useState<LoyaltyPeriod>("all-time");
  const { data, isLoading } = useLeaderboard(period);
  const { data: myRank } = useMyRank(period);

  const entries = (data ?? []).map((e) =>
    toDisplay(e, t("leaderboard.supporter")),
  );
  const top3 = entries.slice(0, 3);
  // Cap the preview at 5 supporters total (podium 3 + 2 rows). The rest live
  // on the full "See all" screen.
  const rest = entries
    .filter((e) => e.rank > 3 && !e.isCurrentUser)
    .slice(0, 2);
  const me = entries.find((e) => e.isCurrentUser);
  const hasMore = entries.length > 5;

  const podiumOrder: (DisplayEntry | undefined)[] = [
    top3[1],
    top3[0],
    top3[2],
  ];
  const podiumH = [verticalScale(100), verticalScale(135), verticalScale(72)];
  const podiumColors: [string, string][] = [
    [COLORS.SILVER, COLORS.SILVER + "88"],
    [COLORS.GOLD, COLORS.GOLD + "88"],
    [COLORS.BRONZE, COLORS.BRONZE + "88"],
  ];
  const podiumRingColors = [COLORS.SILVER, COLORS.GOLD, COLORS.BRONZE];
  const podiumDelays = [350, 150, 500];
  const podiumAvatarSizes = [scale(44), scale(54), scale(40)];

  const isEmpty = !isLoading && entries.length === 0;

  return (
    <View style={styles.wrap}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{t("leaderboard.title")}</Text>
          <Text style={styles.sectionSubtitle}>
            {t("leaderboard.subtitle")}
          </Text>
        </View>
      </View>

      {/* JUDGMENT CALL: replaced "See All" with the period selector — the
          selector is the primary navigation for this view, and the API
          already paginates with `limit`. */}
      <PeriodSelector value={period} onChange={setPeriod} />

      {/* Your standing — surfaced up top so you see yourself first, not last. */}
      {myRank && (
        <View style={standStyles.card}>
          <View style={standStyles.badge}>
            <Text style={standStyles.badgeText}>
              {myRank.rank != null ? `#${myRank.rank}` : "—"}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={standStyles.title}>
              {myRank.rank != null
                ? t("leaderboard.youAreRank", {
                    rank: myRank.rank,
                    total: myRank.totalUsers.toLocaleString(),
                  })
                : t("leaderboard.notRanked")}
            </Text>
            <Text style={standStyles.sub} numberOfLines={1}>
              {myRank.rank == null
                ? t("leaderboard.earnToClimb")
                : myRank.rank === 1
                  ? t("leaderboard.defendLead")
                  : myRank.pointsToNextRank
                    ? t("leaderboard.ptsToPass", {
                        points: myRank.pointsToNextRank.toLocaleString(),
                        name: myRank.nextRankFirstName
                          ? `${myRank.nextRankFirstName} ${
                              myRank.nextRankLastNameInitial ?? ""
                            }`.trim()
                          : `#${myRank.rank - 1}`,
                      })
                    : t("leaderboard.keepEarning")}
            </Text>
          </View>
          <View style={standStyles.ptsWrap}>
            <Text style={standStyles.pts}>
              {myRank.points.toLocaleString()}
            </Text>
            <Text style={standStyles.ptsLabel}>{t("leaderboard.pts")}</Text>
          </View>
        </View>
      )}

      <View style={styles.podiumCard}>
        <LinearGradient
          colors={["#0d0f14", "#161b2e", "#1a1f35"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.arena}
        >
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

          {isLoading ? (
            <SkeletonPodium />
          ) : isEmpty ? (
            <View style={skelStyles.emptyWrap}>
              <Text style={skelStyles.emptyText}>
                {t("leaderboard.beFirst")}
              </Text>
            </View>
          ) : (
            <View style={styles.podiumRow}>
              {podiumOrder.map((entry, i) => {
                if (!entry) {
                  return (
                    <View
                      key={`empty-${i}`}
                      style={styles.podiumCol}
                    />
                  );
                }
                return (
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
                        style={[
                          styles.podPts,
                          { color: podiumRingColors[i] },
                        ]}
                      >
                        {entry.points.toLocaleString()}
                      </Text>
                    </View>
                    <PodiumBar
                      height={podiumH[i]}
                      colors={podiumColors[i]}
                      delay={podiumDelays[i]}
                      rank={entry.rank}
                    />
                  </View>
                );
              })}
            </View>
          )}
        </LinearGradient>

        {!isEmpty && (
          <View style={styles.listWrap}>
            <Text style={styles.listTitle}>{t("leaderboard.rankings")}</Text>

            {rest.map((entry, i) => (
              <LeaderRow key={entry.rank} entry={entry} index={i} />
            ))}

            {/* Only show the in-list "YOUR RANK" row when the user is NOT on
                the podium — otherwise they'd appear twice (podium + here). */}
            {me && me.rank > 3 && (
              <>
                <View style={styles.divider}>
                  <View style={styles.divLine} />
                  <View style={styles.divDot} />
                  <Text style={styles.divText}>{t("leaderboard.yourRank")}</Text>
                  <View style={styles.divDot} />
                  <View style={styles.divLine} />
                </View>
                <LeaderRow entry={me} index={rest.length + 1} />
              </>
            )}

            {hasMore && (
              <TouchableOpacity
                style={styles.seeAllBtn}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({ pathname: "/leaderboard", params: { period } })
                }
              >
                <Text style={styles.seeAllBtnText}>{t("common.seeAll")}</Text>
                <Ionicons
                  name="arrow-forward"
                  size={scale(15)}
                  color={COLORS.GOLD}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonPodium() {
  const shimmer = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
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
  }, [shimmer]);

  const heights = [verticalScale(100), verticalScale(135), verticalScale(72)];
  return (
    <View style={styles.podiumRow}>
      {heights.map((h, i) => (
        <View key={i} style={styles.podiumCol}>
          <View style={styles.aboveBar}>
            <Animated.View
              style={[skelStyles.avatar, { opacity: shimmer }]}
            />
          </View>
          <Animated.View
            style={[skelStyles.bar, { height: h, opacity: shimmer }]}
          />
        </View>
      ))}
    </View>
  );
}

const standStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.HEADER,
    borderRadius: scale(16),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(14),
    gap: scale(12),
  },
  badge: {
    minWidth: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    paddingHorizontal: scale(6),
    backgroundColor: COLORS.GOLD,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: scale(14),
    fontWeight: "900",
    color: "#0b0b0b",
  },
  title: {
    fontSize: scale(13.5),
    fontWeight: "800",
    color: "#fff",
  },
  sub: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.65)",
    marginTop: verticalScale(2),
  },
  ptsWrap: { alignItems: "flex-end" },
  pts: {
    fontSize: scale(15),
    fontWeight: "900",
    color: COLORS.GOLD,
  },
  ptsLabel: {
    fontSize: scale(8.5),
    fontWeight: "800",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.6,
  },
});

const skelStyles = StyleSheet.create({
  avatar: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  bar: {
    width: "100%",
    borderTopLeftRadius: scale(12),
    borderTopRightRadius: scale(12),
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  emptyWrap: {
    paddingVertical: verticalScale(80),
    alignItems: "center",
  },
  emptyText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: scale(14),
    fontWeight: "700",
  },
});

// ─── Podium Bar ───────────────────────────────────────────────────────────────

function PodiumBar({
  height,
  colors,
  delay,
  rank,
}: {
  height: number;
  colors: [string, string];
  delay: number;
  rank: number;
}) {
  const { t } = useTranslation();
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
    rank === 1
      ? t("leaderboard.rank1")
      : rank === 2
        ? t("leaderboard.rank2")
        : t("leaderboard.rank3");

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
  entry: DisplayEntry;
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
  entry: DisplayEntry;
  index: number;
}) {
  const { t } = useTranslation();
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

  return (
    <Animated.View style={{ transform: [{ translateX: tx }], opacity: op }}>
      <View style={[styles.row, entry.isCurrentUser && styles.rowHighlight]}>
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

        <View style={styles.ptsWrap}>
          <Text style={[styles.pts, entry.isCurrentUser && styles.ptsGold]}>
            {entry.points.toLocaleString()}
          </Text>
          <Text style={styles.ptLabel}>{t("leaderboard.pts")}</Text>
        </View>
      </View>
    </Animated.View>
  );
}
