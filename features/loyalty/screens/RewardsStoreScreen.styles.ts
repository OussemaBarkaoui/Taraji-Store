import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

const GOLD = "#f9b418";

export const rewardsStoreStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.BG },

  header: {
    backgroundColor: COLORS.HEADER,
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
  },
  backButton: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    fontSize: scale(20),
    fontWeight: "800",
    color: "#fff",
  },
  couponsLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(6),
    borderRadius: scale(12),
  },
  couponsLinkText: {
    fontSize: scale(11.5),
    fontWeight: "800",
    color: "#fff",
  },
  balancePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    alignSelf: "flex-start",
    marginTop: verticalScale(14),
    backgroundColor: GOLD,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(12),
  },
  balanceText: {
    fontSize: scale(12.5),
    fontWeight: "900",
    color: "#0b0b0b",
    letterSpacing: 0.3,
  },

  scroll: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
  },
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
  cardIcon: {
    width: scale(46),
    height: scale(46),
    borderRadius: scale(12),
    backgroundColor: "rgba(155,25,23,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: scale(14), fontWeight: "800", color: COLORS.TEXT },
  cardDesc: {
    fontSize: scale(11.5),
    lineHeight: scale(16),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(10),
  },
  costPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    backgroundColor: "#fff8e7",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(10),
  },
  costText: { fontSize: scale(12), fontWeight: "900", color: "#b9770e" },

  redeemBtn: {
    backgroundColor: COLORS.HEADER,
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(8),
    borderRadius: scale(10),
    minWidth: scale(96),
    alignItems: "center",
  },
  redeemBtnDisabled: { backgroundColor: "#e3e3e3" },
  redeemText: { fontSize: scale(12.5), fontWeight: "800", color: GOLD },
  redeemTextDisabled: { color: "#999" },

  skeletonCard: {
    height: verticalScale(92),
    borderRadius: scale(16),
    marginBottom: verticalScale(12),
  },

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
});
