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
    paddingBottom: verticalScale(12),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    marginBottom: verticalScale(12),
  },
  categoryTitle: {
    fontSize: scale(20),
    fontWeight: "800",
    color: "#fff",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: scale(14),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
    gap: scale(10),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(14),
    color: "#fff",
    paddingVertical: 0,
  },
  filterButton: {
    padding: scale(6),
    borderRadius: scale(8),
  },
  searchDivider: {
    width: 1,
    height: scale(20),
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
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
    paddingHorizontal: scale(14),
    paddingTop: verticalScale(4),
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

  // Products Grid
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(10),
  },
  gridItem: {
    width: `${(100 - 3) / 2}%`,
    marginBottom: scale(2),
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
    alignItems: "center",
    justifyContent: "center",
    paddingTop: verticalScale(48),
    paddingBottom: verticalScale(48),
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

  // Filter Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  filterModal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    maxHeight: "80%",
  },
  filterModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  filterModalTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: BLACK,
  },
  filterModalContent: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(16),
  },
  filterSection: {
    marginBottom: verticalScale(24),
  },
  filterSectionTitle: {
    fontSize: scale(14),
    fontWeight: "700",
    color: BLACK,
    marginBottom: verticalScale(12),
  },
  priceInputsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: scale(12),
  },
  priceInputWrapper: {
    flex: 1,
  },
  priceLabel: {
    fontSize: scale(12),
    fontWeight: "600",
    color: "#666",
    marginBottom: verticalScale(6),
  },
  priceInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: scale(10),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    fontSize: scale(14),
    color: BLACK,
  },
  priceDash: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(8),
    height: scale(20),
  },
  priceDashText: {
    fontSize: scale(14),
    color: "#999",
  },
  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
    gap: scale(12),
  },
  sortRadio: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    borderWidth: 2,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
  },
  sortRadioActive: {
    borderColor: GOLD,
  },
  sortRadioDot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    backgroundColor: GOLD,
  },
  sortOptionText: {
    fontSize: scale(14),
    fontWeight: "500",
    color: BLACK,
  },
  filterModalFooter: {
    flexDirection: "row",
    gap: scale(12),
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(20),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  resetButton: {
    flex: 1,
    paddingVertical: verticalScale(12),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  resetButtonText: {
    fontSize: scale(14),
    fontWeight: "600",
    color: "#666",
  },
  applyButton: {
    flex: 1,
    paddingVertical: verticalScale(12),
    borderRadius: scale(12),
    backgroundColor: GOLD,
    alignItems: "center",
  },
  applyButtonText: {
    fontSize: scale(14),
    fontWeight: "700",
    color: DARK_RED,
  },
});


