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

  // Standalone "My Orders" tab empty state
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: verticalScale(70),
    paddingHorizontal: scale(40),
  },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "800",
    color: COLORS.TEXT,
    marginTop: verticalScale(12),
  },
  emptySubtitle: {
    fontSize: scale(12.5),
    color: COLORS.MUTED,
    textAlign: "center",
    marginTop: verticalScale(6),
    lineHeight: scale(18),
  },

  // Transparent container — each order is now its own elevated card.
  txCard: {
    gap: verticalScale(12),
  },
  // Each order is its own elevated card with a status-colored left stripe.
  card: {
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: COLORS.WHITE,
    borderRadius: scale(18),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  accent: { width: scale(5) },
  cardInner: {
    flex: 1,
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(14),
  },
  txMain: {
    flexDirection: "row",
    alignItems: "center",
  },
  txImageWrap: {
    marginRight: scale(12),
  },
  txImage: {
    width: scale(54),
    height: scale(54),
    borderRadius: scale(12),
    backgroundColor: "#f2f2f2",
  },
  txImageFallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(249,180,24,0.12)",
  },
  // "+N" badge for multi-product orders, pinned to the photo's corner.
  moreBadge: {
    position: "absolute",
    right: scale(-5),
    bottom: scale(-5),
    minWidth: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    paddingHorizontal: scale(4),
    backgroundColor: COLORS.HEADER,
    borderWidth: 1.5,
    borderColor: COLORS.WHITE,
    alignItems: "center",
    justifyContent: "center",
  },
  moreBadgeText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: COLORS.GOLD,
  },
  txDivider: {
    height: 1,
    backgroundColor: "#f1f1f1",
    marginTop: verticalScale(12),
  },
  // Slim full-width action — light gold tint so it complements the card
  // instead of a heavy black slab floating to one side.
  buyAgainBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    alignSelf: "stretch",
    marginTop: verticalScale(10),
    paddingVertical: verticalScale(9),
    borderRadius: scale(10),
    backgroundColor: COLORS.GOLD_BG,
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.55)",
  },
  buyAgainText: {
    fontSize: scale(12.5),
    fontWeight: "800",
    color: COLORS.DARK_RED,
    letterSpacing: 0.3,
  },
  txInfo: { flex: 1 },
  txTitle: { fontSize: scale(14), fontWeight: "700", color: COLORS.TEXT },
  txDesc: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(3),
  },
  txRight: { alignItems: "flex-end", marginLeft: scale(8) },
  txAmt: { fontSize: scale(15), fontWeight: "900" },
  txDate: {
    fontSize: scale(10),
    color: COLORS.MUTED,
    marginTop: verticalScale(3),
  },
  txChevron: { marginLeft: scale(4) },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    alignSelf: "flex-start",
    paddingHorizontal: scale(9),
    paddingVertical: verticalScale(4),
    borderRadius: scale(20),
    marginTop: verticalScale(7),
  },
  statusDot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
  },
  statusText: {
    fontSize: scale(10),
    fontWeight: "800",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  emptyText: {
    textAlign: "center",
    paddingVertical: verticalScale(16),
    color: COLORS.MUTED,
    fontSize: scale(12),
  },
  skeletonRow: {
    height: verticalScale(58),
    marginHorizontal: scale(12),
    marginVertical: verticalScale(8),
    borderRadius: scale(10),
  },
});
