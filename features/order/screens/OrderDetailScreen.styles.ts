import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const orderDetailStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  /* Header */
  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(20),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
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
  headerTitle: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#fff",
    flex: 1,
  },
  headerSubtitle: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.6)",
    marginTop: verticalScale(2),
    letterSpacing: 0.5,
  },

  /* Status pill */
  statusPill: {
    alignSelf: "flex-start",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(5),
    borderRadius: scale(12),
    marginTop: verticalScale(14),
  },
  statusPillText: {
    fontSize: scale(11),
    fontWeight: "800",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  /* Card layout */
  scroll: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(40),
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(16),
    padding: scale(16),
    marginBottom: verticalScale(12),
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(12),
  },
  cardTitle: {
    fontSize: scale(14),
    fontWeight: "800",
    color: COLORS.TEXT,
  },

  /* Address rows */
  addressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(4),
  },
  addressLabel: {
    fontSize: scale(12),
    color: COLORS.MUTED,
  },
  addressValue: {
    fontSize: scale(12),
    color: COLORS.TEXT,
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
    marginLeft: scale(12),
  },

  /* Items */
  itemRow: {
    flexDirection: "row",
    paddingVertical: verticalScale(10),
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#f3f3f3",
  },
  itemImage: {
    width: scale(60),
    height: scale(70),
    borderRadius: scale(8),
    backgroundColor: "#eee",
  },
  itemBody: { flex: 1, marginLeft: scale(12), justifyContent: "space-between" },
  itemTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  itemMeta: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(3),
  },
  itemCustom: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "#9b1917",
    marginTop: verticalScale(4),
    letterSpacing: 0.4,
  },
  itemBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(6),
  },
  itemPrice: {
    fontSize: scale(13),
    fontWeight: "800",
    color: COLORS.TEXT,
  },
  itemQty: {
    fontSize: scale(11),
    color: COLORS.MUTED,
  },

  /* Totals */
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: verticalScale(4),
  },
  totalLabel: { fontSize: scale(12), color: COLORS.MUTED },
  totalValue: {
    fontSize: scale(12),
    color: COLORS.TEXT,
    fontWeight: "600",
  },
  totalDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: verticalScale(8),
  },
  grandLabel: { fontSize: scale(14), fontWeight: "800", color: COLORS.TEXT },
  grandValue: { fontSize: scale(16), fontWeight: "800", color: COLORS.RED },
  discountValue: { color: "#2e7d32" },

  /* Timeline */
  timelineRow: {
    flexDirection: "row",
    paddingBottom: verticalScale(14),
  },
  timelineDotWrap: {
    width: scale(28),
    alignItems: "center",
  },
  timelineDot: {
    width: scale(12),
    height: scale(12),
    borderRadius: scale(6),
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#e2e2e2",
    marginTop: verticalScale(4),
  },
  timelineBody: { flex: 1, marginLeft: scale(8) },
  timelineLabel: {
    fontSize: scale(13),
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  timelineWhen: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
  },
  timelineNote: {
    fontSize: scale(11),
    color: COLORS.MUTED,
    marginTop: verticalScale(2),
    fontStyle: "italic",
  },

  /* Loading / error */
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: scale(24),
  },
  errorText: {
    fontSize: scale(13),
    color: COLORS.MUTED,
    textAlign: "center",
    marginTop: verticalScale(8),
  },
});
