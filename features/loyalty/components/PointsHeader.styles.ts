import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const pointsHeaderStyles = StyleSheet.create({
  wrap: {
    marginHorizontal: scale(20),
    // No marginTop — OrderScreen's scroll paddingTop owns the gap from
    // the OrderHeader, so the spacing isn't duplicated.
    marginTop: 0,
    backgroundColor: "#0b0b0b",
    borderRadius: scale(20),
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(20),
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 1.5,
  },
  infoBtn: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(251,191,36,0.10)",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: verticalScale(4),
  },
  balance: {
    fontFamily: "BebasNeue",
    fontSize: scale(48),
    color: "#FBBF24",
    lineHeight: scale(50),
    letterSpacing: 1,
  },
  pts: {
    fontSize: scale(13),
    fontWeight: "800",
    color: "#FBBF24",
    letterSpacing: 1.5,
    marginLeft: scale(8),
    marginBottom: verticalScale(6),
  },
  subtitle: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 1.3,
    marginTop: verticalScale(8),
  },
  skelBar: {
    height: verticalScale(40),
    width: scale(160),
    borderRadius: scale(8),
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: verticalScale(6),
  },
  skelSub: {
    height: verticalScale(11),
    width: scale(140),
    borderRadius: scale(6),
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: verticalScale(12),
  },

  // Season prize banner
  prizeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    marginTop: verticalScale(16),
    paddingTop: verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: "rgba(251,191,36,0.18)",
  },
  prizeIcon: {
    fontSize: scale(26),
  },
  prizeTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: scale(8),
  },
  prizeTitle: {
    fontSize: scale(12),
    fontWeight: "800",
    color: "#FBBF24",
    letterSpacing: 0.6,
    flexShrink: 1,
  },
  countdownPill: {
    backgroundColor: "rgba(251,191,36,0.18)",
    borderColor: "rgba(251,191,36,0.45)",
    borderWidth: 1,
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: scale(8),
  },
  countdownText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "#FBBF24",
    letterSpacing: 0.8,
  },
  prizeText: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.7)",
    marginTop: verticalScale(2),
    lineHeight: scale(15),
  },
});
