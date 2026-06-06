import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

const GOLD = "#f9b418";

export const myCouponsStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.BG },

  header: {
    backgroundColor: COLORS.HEADER,
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: { flexDirection: "row", alignItems: "center", gap: scale(10) },
  backButton: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: scale(20), fontWeight: "800", color: "#fff" },

  scroll: { paddingHorizontal: scale(20), paddingTop: verticalScale(18) },
  intro: {
    fontSize: scale(12),
    lineHeight: scale(18),
    color: COLORS.MUTED,
    marginBottom: verticalScale(16),
  },

  card: {
    flexDirection: "row",
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(16),
    padding: scale(14),
    marginBottom: verticalScale(12),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardInactive: { opacity: 0.6 },
  cardLeft: {
    width: scale(46),
    height: scale(46),
    borderRadius: scale(12),
    backgroundColor: "rgba(155,25,23,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  cardBody: { flex: 1 },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardValue: { fontSize: scale(15), fontWeight: "900", color: COLORS.TEXT },
  cardTitle: {
    fontSize: scale(11.5),
    color: COLORS.MUTED,
    marginTop: verticalScale(1),
  },

  codeBox: {
    marginTop: verticalScale(8),
    borderWidth: 1,
    borderColor: "#ddd",
    borderStyle: "dashed",
    borderRadius: scale(8),
    paddingVertical: verticalScale(7),
    paddingHorizontal: scale(10),
    backgroundColor: "#fafafa",
    alignSelf: "flex-start",
  },
  code: {
    fontSize: scale(14),
    fontWeight: "900",
    letterSpacing: 1.2,
    color: "#9b1917",
  },
  codeInactive: { color: "#999" },
  expiry: {
    fontSize: scale(10.5),
    color: COLORS.MUTED,
    marginTop: verticalScale(6),
  },

  statusBadge: {
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    borderRadius: scale(8),
    backgroundColor: "#eee",
  },
  badgeActive: { backgroundColor: "#e8f5e9" },
  badgeUsed: { backgroundColor: "#eeeeee" },
  badgeExpired: { backgroundColor: "#f3f3f3" },
  statusText: {
    fontSize: scale(9.5),
    fontWeight: "800",
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: "#888",
  },
  statusTextActive: { color: "#2e7d32" },

  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: verticalScale(60),
    paddingHorizontal: scale(30),
  },
  emptyTitle: {
    fontSize: scale(15),
    fontWeight: "800",
    color: COLORS.TEXT,
    marginTop: verticalScale(12),
  },
  emptySub: {
    fontSize: scale(12),
    color: COLORS.MUTED,
    textAlign: "center",
    marginTop: verticalScale(6),
    lineHeight: scale(18),
  },
  storeBtn: {
    marginTop: verticalScale(16),
    backgroundColor: COLORS.HEADER,
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    borderRadius: scale(12),
  },
  storeBtnText: { color: GOLD, fontWeight: "800", fontSize: scale(13) },
});
