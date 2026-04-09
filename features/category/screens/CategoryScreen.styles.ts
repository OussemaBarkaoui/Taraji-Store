import { BG, BLACK, DARK_RED, GOLD } from "@/shared/constants/Colors";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { StyleSheet } from "react-native";

export const categoryScreenStyles = StyleSheet.create({
  // Screen & Layout
  screen: {
    flex: 1,
    backgroundColor: BG,
  },
  header: {
    backgroundColor: BLACK,
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  categoryTitle: {
    fontSize: scale(20),
    fontWeight: "800",
    color: "#fff",
  },
  headerRight: {
    flexDirection: "row",
    gap: scale(10),
  },
  headerBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Content
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(24),
  },

  // Categories
  categoriesRow: {
    gap: scale(8),
    paddingBottom: verticalScale(12),
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(9),
    borderRadius: scale(12),
    backgroundColor: "#fff",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  categoryChipActive: {
    backgroundColor: GOLD,
    elevation: 3,
    shadowOpacity: 0.12,
  },
  categoryLabel: { fontSize: scale(12), fontWeight: "600", color: "#777" },
  categoryLabelActive: { color: DARK_RED, fontWeight: "700" },

  // Filter & Sort
  filterBar: {
    flexDirection: "row",
    gap: scale(10),
    marginBottom: verticalScale(16),
  },
  filterButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    paddingVertical: verticalScale(10),
    borderRadius: scale(12),
    backgroundColor: "#fff",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  filterButtonActive: {
    backgroundColor: GOLD,
  },
  filterButtonText: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#777",
  },
  filterButtonTextActive: {
    color: DARK_RED,
    fontWeight: "700",
  },

  // Products Grid
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(12),
  },
  productCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    height: verticalScale(280),
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: scale(140),
    backgroundColor: "#f5f5f5",
  },
  heartBtn: {
    position: "absolute",
    top: scale(8),
    right: scale(8),
    zIndex: 11,
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  productInfo: {
    padding: scale(12),
    flex: 1,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: scale(12),
    fontWeight: "600",
    color: BLACK,
    marginBottom: verticalScale(4),
  },
  productPrice: {
    fontSize: scale(14),
    fontWeight: "700",
    color: DARK_RED,
    marginBottom: verticalScale(8),
  },
  addButton: {
    backgroundColor: GOLD,
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(12),
    borderRadius: scale(8),
    alignItems: "center",
  },
  addButtonText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: DARK_RED,
  },

  // Empty State
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: verticalScale(60),
  },
  emptyIcon: {
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: BLACK,
    marginBottom: verticalScale(8),
  },
  emptySubtitle: {
    fontSize: scale(14),
    color: "#999",
    textAlign: "center",
  },
});
