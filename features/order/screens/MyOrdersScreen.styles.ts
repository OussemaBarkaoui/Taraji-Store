import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const myOrdersStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(18),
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
  headerTitle: { fontSize: scale(18), fontWeight: "800", color: "#fff" },

  scroll: {
    padding: scale(16),
    paddingBottom: verticalScale(40),
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(14),
    marginBottom: verticalScale(12),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  orderId: { fontSize: scale(14), fontWeight: "800", color: COLORS.TEXT },
  orderDate: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  badge: {
    paddingHorizontal: scale(9),
    paddingVertical: verticalScale(3),
    borderRadius: scale(9),
  },
  badgeText: {
    fontSize: scale(10),
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#f1f1f1",
    marginVertical: verticalScale(10),
  },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemsText: { fontSize: scale(12), color: COLORS.MUTED },
  total: { fontSize: scale(15), fontWeight: "800", color: COLORS.RED },

  /* States */
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: scale(40),
  },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "700",
    color: COLORS.TEXT,
    marginTop: verticalScale(12),
  },
  emptySub: {
    fontSize: scale(13),
    color: COLORS.MUTED,
    marginTop: verticalScale(4),
    textAlign: "center",
  },
  shopBtn: {
    marginTop: verticalScale(20),
    backgroundColor: COLORS.GOLD,
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: scale(12),
  },
  shopBtnText: { fontSize: scale(14), fontWeight: "800", color: COLORS.RED },

  skeletonCard: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    height: verticalScale(110),
    marginBottom: verticalScale(12),
  },
});
