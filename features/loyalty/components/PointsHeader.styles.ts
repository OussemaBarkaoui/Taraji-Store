import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const pointsHeaderStyles = StyleSheet.create({
  wrap: {
    marginHorizontal: scale(20),
    marginTop: verticalScale(14),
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
  label: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 1.5,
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
});
