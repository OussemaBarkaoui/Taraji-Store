import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const recentOrdersStyles = StyleSheet.create({
  section: { marginTop: verticalScale(22), paddingHorizontal: scale(20) },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(12),
  },
  sectionTitle: { fontSize: scale(18), fontWeight: "700", color: COLORS.TEXT },
  sectionSubtitle: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: COLORS.GOLD },

  txCard: {
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
  },
  txBorder: { borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  txIcon: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  txInfo: { flex: 1 },
  txTitle: { fontSize: scale(13), fontWeight: "600", color: COLORS.TEXT },
  txDesc: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  txRight: { alignItems: "flex-end" },
  txAmt: { fontSize: scale(13), fontWeight: "700" },
  txDate: {
    fontSize: scale(10),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    borderRadius: scale(8),
    marginTop: verticalScale(4),
  },
  statusText: {
    fontSize: scale(10),
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  emptyText: {
    textAlign: "center",
    paddingVertical: verticalScale(16),
    color: COLORS.MUTED,
    fontSize: scale(12),
  },
});
