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
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: "#fff",
    borderRadius: scale(16),
    marginBottom: verticalScale(12),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  // Status-colored stripe down the left edge.
  accent: { width: scale(5) },
  cardInner: {
    flex: 1,
    flexDirection: "row",
    gap: scale(12),
    padding: scale(13),
  },

  // ── Thumbnail ──
  thumbWrap: {
    width: scale(58),
    height: scale(58),
    borderRadius: scale(13),
    backgroundColor: "#f1f1f1",
    overflow: "hidden",
    position: "relative",
  },
  thumb: { width: "100%", height: "100%" },
  thumbCount: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15,15,15,0.78)",
    paddingHorizontal: scale(5),
    paddingVertical: verticalScale(1),
    borderTopLeftRadius: scale(8),
  },
  thumbCountText: { color: "#fff", fontSize: scale(9), fontWeight: "800" },

  content: { flex: 1, justifyContent: "center" },

  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: scale(8),
  },
  orderId: {
    flexShrink: 1,
    fontSize: scale(14),
    fontWeight: "800",
    color: COLORS.TEXT,
  },
  orderDate: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(3),
  },

  // ── Status pill (icon + label) ──
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: scale(9),
  },
  statusPillText: {
    fontSize: scale(9.5),
    fontWeight: "800",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },

  cardDivider: {
    height: 1,
    backgroundColor: "#f2f2f2",
    marginVertical: verticalScale(9),
  },
  cardBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  // ── Payment chip (dot + label) ──
  payChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: scale(8),
  },
  payDot: { width: scale(6), height: scale(6), borderRadius: scale(3) },
  payText: {
    fontSize: scale(10),
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  total: { fontSize: scale(15.5), fontWeight: "900", color: COLORS.RED },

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
