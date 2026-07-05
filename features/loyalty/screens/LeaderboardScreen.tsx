import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { PeriodSelector } from "@/features/loyalty/components/PeriodSelector";
import { useLeaderboard, useMyRank } from "@/features/loyalty/hooks/useLoyalty";
import type {
  LeaderboardApiEntry,
  LoyaltyPeriod,
} from "@/features/loyalty/types/loyalty";

const PERIODS: LoyaltyPeriod[] = ["all-time", "monthly", "weekly"];

const rankColor = (rank: number): string | null =>
  rank === 1
    ? COLORS.GOLD
    : rank === 2
      ? COLORS.SILVER
      : rank === 3
        ? COLORS.BRONZE
        : null;

const displayName = (e: LeaderboardApiEntry, fallback: string) => {
  const first = e.firstName?.trim();
  const lastInitial = e.lastNameInitial
    ? e.lastNameInitial.endsWith(".")
      ? e.lastNameInitial
      : `${e.lastNameInitial}.`
    : "";
  return first ? `${first} ${lastInitial}`.trim() : fallback;
};

const initialsFor = (e: LeaderboardApiEntry, fallback: string) => {
  const a = (e.firstName?.charAt(0) || fallback.charAt(0)) ?? "";
  const b = e.lastNameInitial?.replace(/\./g, "").charAt(0) ?? "";
  return (a + b).toUpperCase();
};

export default function LeaderboardScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ period?: string }>();
  const initial = PERIODS.includes(params.period as LoyaltyPeriod)
    ? (params.period as LoyaltyPeriod)
    : "all-time";

  const [period, setPeriod] = useState<LoyaltyPeriod>(initial);
  const { data, isLoading } = useLeaderboard(period, 100);
  const { data: myRank } = useMyRank(period);
  const entries = data ?? [];

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/order");
  };

  const renderItem = ({ item: e }: { item: LeaderboardApiEntry }) => {
    const isMe = e.isCurrentUser;
    const top = rankColor(e.rank);
    const name = displayName(e, t("leaderboard.supporter"));
    return (
      <View style={[s.row, isMe && s.rowMe]}>
        {isMe && <View style={s.meBar} />}

        <View style={[s.rankWrap, top ? { backgroundColor: top } : null]}>
          <Text style={[s.rankText, top ? s.rankTextTop : null]}>{e.rank}</Text>
        </View>

        <View style={[s.avatar, isMe && s.avatarMe]}>
          <Text style={[s.avatarText, isMe && s.avatarTextMe]}>
            {initialsFor(e, t("leaderboard.supporter"))}
          </Text>
        </View>

        <Text style={[s.name, isMe && s.nameMe]} numberOfLines={1}>
          {name}
          {isMe ? `  ${t("events.you")}` : ""}
        </Text>

        <View style={s.ptsWrap}>
          <Text style={[s.pts, isMe && s.ptsMe]}>
            {e.points.toLocaleString()}
          </Text>
          <Text style={s.ptLabel}>{t("leaderboard.pts")}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={s.screen}>
      {/* ── Header ── */}
      <View style={s.header}>
        <TouchableOpacity style={s.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <View>
          <Text style={s.headerTitle}>{t("leaderboard.title")}</Text>
          <Text style={s.headerSubtitle}>{t("leaderboard.subtitle")}</Text>
        </View>
        <View style={s.headerTrophy}>
          <Ionicons name="trophy" size={scale(18)} color={COLORS.GOLD} />
        </View>
      </View>

      <View style={s.periodWrap}>
        <PeriodSelector value={period} onChange={setPeriod} />
      </View>

      {/* ── Your standing ── */}
      {myRank && (
        <View style={s.standCard}>
          <View style={s.standBadge}>
            <Text style={s.standBadgeText}>
              {myRank.rank != null ? `#${myRank.rank}` : "—"}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.standTitle} numberOfLines={1}>
              {myRank.rank != null
                ? t("leaderboard.youAreRank", {
                    rank: myRank.rank,
                    total: myRank.totalUsers.toLocaleString(),
                  })
                : t("leaderboard.notRanked")}
            </Text>
          </View>
          <View style={s.standPtsWrap}>
            <Text style={s.standPts}>{myRank.points.toLocaleString()}</Text>
            <Text style={s.standPtsLabel}>{t("leaderboard.pts")}</Text>
          </View>
        </View>
      )}

      <FlatList
        data={entries}
        keyExtractor={(e) => String(e.userId ?? e.rank)}
        renderItem={renderItem}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator
              color={COLORS.DARK_RED}
              style={{ marginTop: verticalScale(40) }}
            />
          ) : (
            <View style={s.empty}>
              <Ionicons name="trophy-outline" size={scale(44)} color="#ccc" />
              <Text style={s.emptyText}>{t("leaderboard.beFirst")}</Text>
            </View>
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(16),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  backButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: scale(17), fontWeight: "800", color: "#fff" },
  headerSubtitle: {
    fontSize: scale(11.5),
    color: "rgba(255,255,255,0.6)",
    marginTop: verticalScale(2),
  },
  headerTrophy: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.DARK_RED,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: "auto",
  },

  periodWrap: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
  },

  // ── Your standing ──
  standCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    marginHorizontal: scale(20),
    marginTop: verticalScale(12),
    backgroundColor: COLORS.HEADER,
    borderRadius: scale(16),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
  },
  standBadge: {
    minWidth: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    paddingHorizontal: scale(6),
    backgroundColor: COLORS.GOLD,
    alignItems: "center",
    justifyContent: "center",
  },
  standBadgeText: { fontSize: scale(14), fontWeight: "900", color: "#0b0b0b" },
  standTitle: { fontSize: scale(13.5), fontWeight: "800", color: "#fff" },
  standPtsWrap: { alignItems: "flex-end" },
  standPts: { fontSize: scale(15), fontWeight: "900", color: COLORS.GOLD },
  standPtsLabel: {
    fontSize: scale(8.5),
    fontWeight: "800",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.6,
  },

  // ── List ──
  list: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(30),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    backgroundColor: "#fff",
    borderRadius: scale(14),
    paddingVertical: verticalScale(11),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(8),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    overflow: "hidden",
  },
  rowMe: {
    borderWidth: 1.5,
    borderColor: COLORS.GOLD,
    backgroundColor: "#fffaf0",
  },
  meBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: scale(4),
    backgroundColor: COLORS.GOLD,
  },
  rankWrap: {
    width: scale(30),
    height: scale(30),
    borderRadius: scale(15),
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: { fontSize: scale(13), fontWeight: "900", color: "#999" },
  rankTextTop: { color: "#0b0b0b" },
  avatar: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(155,25,23,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarMe: { backgroundColor: "rgba(249,180,24,0.18)" },
  avatarText: { fontSize: scale(13), fontWeight: "900", color: COLORS.DARK_RED },
  avatarTextMe: { color: "#b67e00" },
  name: { flex: 1, fontSize: scale(13.5), fontWeight: "700", color: COLORS.TEXT },
  nameMe: { color: COLORS.DARK_RED },
  ptsWrap: { alignItems: "flex-end" },
  pts: { fontSize: scale(14.5), fontWeight: "900", color: COLORS.TEXT },
  ptsMe: { color: "#b67e00" },
  ptLabel: {
    fontSize: scale(8),
    fontWeight: "800",
    color: COLORS.MUTED,
    letterSpacing: 0.5,
  },

  empty: {
    alignItems: "center",
    gap: verticalScale(10),
    marginTop: verticalScale(50),
  },
  emptyText: { fontSize: scale(13.5), color: "#999", fontWeight: "700" },
});
