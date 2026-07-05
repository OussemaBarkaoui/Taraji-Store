import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const orderTabsStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    marginHorizontal: scale(20),
    marginBottom: verticalScale(18),
    backgroundColor: "#ececec",
    borderRadius: scale(14),
    padding: scale(4),
    gap: scale(4),
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(5),
    paddingHorizontal: scale(4),
    paddingVertical: verticalScale(11),
    borderRadius: scale(11),
  },
  tabActive: {
    backgroundColor: COLORS.HEADER,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  tabText: {
    flexShrink: 1,
    fontSize: scale(12),
    fontWeight: "800",
    color: "#888",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  tabTextActive: {
    color: COLORS.GOLD,
  },
});
