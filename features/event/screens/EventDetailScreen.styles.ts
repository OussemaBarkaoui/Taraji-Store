import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const TEXT = "#1a1a1a";
const MUTED = "#888";
const GOLD = "#f9b418";
const RED = "#9b1917";

export const eventDetailStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  /* ── Hero ── */
  hero: {
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(22),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(28),
    borderBottomRightRadius: scale(28),
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(14),
  },
  backButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(249, 180, 24, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  compChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    backgroundColor: "rgba(249, 180, 24, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.3)",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(10),
  },
  compChipText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: GOLD,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  heroTitle: {
    fontSize: scale(24),
    fontWeight: "900",
    color: GOLD,
    letterSpacing: 0.3,
  },
  matchupRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    marginTop: verticalScale(6),
  },
  team: { fontSize: scale(14), fontWeight: "700", color: "#ffdf9e" },
  vsLabel: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.7)",
    letterSpacing: 1,
  },

  /* Countdown + multiplier strip below title */
  heroStatRow: {
    flexDirection: "row",
    gap: scale(10),
    marginTop: verticalScale(16),
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: scale(14),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(12),
  },
  statLabel: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.7)",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: scale(18),
    fontWeight: "900",
    color: "#ffdf9e",
    marginTop: verticalScale(2),
  },
  statValueGold: { color: GOLD },

  endedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    borderRadius: scale(8),
    marginTop: verticalScale(12),
  },
  endedBadgeText: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "#ffdf9e",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  /* ── Cards / sections ── */
  scroll: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(40),
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(18),
    padding: scale(16),
    marginBottom: verticalScale(14),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(14),
  },
  cardTitle: { fontSize: scale(15), fontWeight: "800", color: TEXT },

  /* ── Leaderboard rows ── */
  lbRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: "#f3f3f3",
  },
  lbRowMe: {
    backgroundColor: "rgba(249,180,24,0.08)",
    borderRadius: scale(10),
    paddingHorizontal: scale(10),
    borderBottomWidth: 0,
    marginTop: verticalScale(8),
  },
  rankWrap: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
    backgroundColor: "#f3f3f3",
  },
  rankWrapTop3: { backgroundColor: GOLD + "33" },
  rankWrapMe: { backgroundColor: GOLD },
  rankText: { fontSize: scale(13), fontWeight: "800", color: TEXT },
  rankTextTop3: { color: RED },
  rankTextMe: { color: RED },

  lbName: { flex: 1, fontSize: scale(13), fontWeight: "700", color: TEXT },
  lbNameMe: { color: RED },
  lbPts: { fontSize: scale(14), fontWeight: "900", color: GOLD },

  /* ── Prizes ── */
  prizeText: {
    fontSize: scale(13),
    color: TEXT,
    lineHeight: scale(20),
  },

  /* ── Pinned collection rail ── */
  collectionEmpty: {
    fontSize: scale(12),
    color: MUTED,
    fontStyle: "italic",
  },
  collectionCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    marginTop: verticalScale(10),
    alignSelf: "flex-start",
    backgroundColor: GOLD,
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
    borderRadius: scale(10),
  },
  collectionCtaText: {
    fontSize: scale(12),
    fontWeight: "800",
    color: RED,
    letterSpacing: 0.3,
  },
});
