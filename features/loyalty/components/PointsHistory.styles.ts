import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

// Center of the timeline badge from the top of each row.
const BADGE_CENTER = verticalScale(14) + scale(19);

export const pointsHistoryStyles = StyleSheet.create({
  section: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(22),
  },

  // ── Header ──
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(10),
    paddingHorizontal: scale(4),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
  },
  headerIcon: {
    width: scale(26),
    height: scale(26),
    borderRadius: scale(13),
    backgroundColor: "rgba(249,180,24,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: scale(15),
    fontWeight: "800",
    color: COLORS.TEXT,
  },
  countBadge: {
    minWidth: scale(24),
    height: scale(22),
    borderRadius: scale(11),
    paddingHorizontal: scale(7),
    backgroundColor: COLORS.HEADER,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: {
    color: "#fff",
    fontSize: scale(11.5),
    fontWeight: "800",
  },

  // ── Card ──
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(16),
    paddingHorizontal: scale(6),
    paddingVertical: verticalScale(2),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  // ── Timeline item ──
  item: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  timelineCol: {
    width: scale(46),
    alignItems: "center",
    paddingTop: verticalScale(14),
    position: "relative",
  },
  connectorTop: {
    position: "absolute",
    top: 0,
    height: BADGE_CENTER,
    width: 2,
    left: "50%",
    marginLeft: -1,
    backgroundColor: "#ececec",
    zIndex: 0,
  },
  connectorBottom: {
    position: "absolute",
    top: BADGE_CENTER,
    bottom: 0,
    width: 2,
    left: "50%",
    marginLeft: -1,
    backgroundColor: "#ececec",
    zIndex: 0,
  },
  badge: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },

  body: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(14),
    paddingRight: scale(8),
  },
  title: {
    fontSize: scale(13.5),
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  date: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },

  // ── Earn / spend pill ──
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(3),
    paddingHorizontal: scale(9),
    paddingVertical: verticalScale(5),
    borderRadius: scale(12),
  },
  pillEarn: { backgroundColor: "#e8f5e9" },
  // Amber, not red — red + white is the rival's palette.
  pillSpend: { backgroundColor: "#fbefda" },
  pillText: {
    fontSize: scale(12.5),
    fontWeight: "900",
  },

  // ── Show more / less ──
  moreBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    paddingVertical: verticalScale(12),
  },
  moreText: {
    fontSize: scale(12.5),
    fontWeight: "800",
    color: COLORS.DARK_RED,
  },

  // ── Empty ──
  empty: {
    paddingVertical: verticalScale(28),
    alignItems: "center",
    gap: verticalScale(8),
  },
  emptyText: {
    fontSize: scale(13),
    color: COLORS.MUTED,
    fontWeight: "600",
  },
});
