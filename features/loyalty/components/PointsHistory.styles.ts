import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const pointsHistoryStyles = StyleSheet.create({
  section: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(22),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(14),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: scale(14),
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  list: {
    marginTop: verticalScale(8),
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(14),
    paddingVertical: verticalScale(4),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowInfo: {
    flex: 1,
    marginRight: scale(8),
  },
  rowTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  rowDate: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  rowAmount: {
    fontSize: scale(14),
    fontWeight: "900",
  },
  amountPositive: {
    color: "#2e7d32",
  },
  // Amber, not red — red + white is the rival's palette. Amber still reads
  // as a deduction without it.
  amountNegative: {
    color: "#c77f0e",
  },
  empty: {
    paddingVertical: verticalScale(24),
    alignItems: "center",
  },
  emptyText: {
    fontSize: scale(13),
    color: COLORS.MUTED,
    fontWeight: "600",
  },
});
