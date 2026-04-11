import { BG, BLACK, DARK_RED, GOLD } from "@/shared/constants/Colors";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { StyleSheet } from "react-native";

export const homeScreenStyles = StyleSheet.create({
  // Screen & Layout
  screen: { flex: 1, backgroundColor: BG },
  scrollContent: { paddingTop: verticalScale(14) },

  // Header Section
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
    marginBottom: verticalScale(14),
    gap: scale(8),
  },

  // Logo + text grouped horizontally
  logoSection: {
    flexDirection: "column",
    alignItems: "flex-start",
    flex: 1,
  },
  logo: {
    width: scale(150),
    height: scale(50),
    borderRadius: scale(10),
  },
  greeting: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.45)",
    fontWeight: "500",
  },

  // Action buttons
  headerActions: { flexDirection: "row", gap: scale(10) },
  headerBtn: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: scale(8),
    right: scale(9),
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: "#f9b418",
    borderWidth: 1.5,
    borderColor: BLACK,
  },
  cartBadge: {
    position: "absolute",
    top: scale(6),
    right: scale(6),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: GOLD,
    borderWidth: 1.5,
    borderColor: BLACK,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: { fontSize: scale(10), fontWeight: "700", color: DARK_RED },

  // Search Bar
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: scale(14),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
    gap: scale(10),
    marginBottom: verticalScale(10),
  },
  searchInput: {
    flex: 1,
    fontSize: scale(14),
    color: "#fff",
    paddingVertical: 0,
  },
  searchDivider: {
    width: 1,
    height: scale(20),
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  // Search Results Dropdown
  searchDropdown: {
    position: "absolute",
    top: verticalScale(172),
    left: scale(16),
    right: scale(16),
    backgroundColor: "#fff",
    borderRadius: scale(18),
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    maxHeight: verticalScale(420),
    zIndex: 1000,
    overflow: "hidden",
  },
  searchDropdownHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    paddingHorizontal: scale(18),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  searchDropdownHeaderText: {
    fontSize: scale(12),
    color: "#999",
    fontWeight: "500",
  },
  searchResultsContainer: {
    paddingVertical: verticalScale(4),
  },
  searchResultItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    gap: scale(14),
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  searchResultItemLast: {
    borderBottomWidth: 0,
  },
  searchResultImageWrap: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(14),
    backgroundColor: "#f8f8f8",
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  searchResultImage: {
    width: "100%",
    height: "100%",
  },
  searchResultInfo: {
    flex: 1,
    gap: verticalScale(2),
  },
  searchResultTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: BLACK,
  },
  searchResultCategory: {
    fontSize: scale(11),
    color: "#aaa",
    fontWeight: "500",
  },
  searchResultPrice: {
    fontSize: scale(13),
    fontWeight: "800",
    color: DARK_RED,
    marginTop: verticalScale(1),
  },
  searchResultArrow: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
  },
  searchEmptyState: {
    alignItems: "center",
    paddingVertical: verticalScale(32),
    paddingHorizontal: scale(20),
  },
  searchEmptyIcon: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(32),
    backgroundColor: "#f8f8f8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(12),
  },
  searchEmptyTitle: {
    fontSize: scale(15),
    fontWeight: "700",
    color: "#333",
    marginBottom: verticalScale(4),
  },
  searchEmptySubtitle: {
    fontSize: scale(12),
    color: "#aaa",
    textAlign: "center",
  },
  searchFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    paddingVertical: verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    backgroundColor: "#fafafa",
  },
  searchFooterText: {
    fontSize: scale(13),
    fontWeight: "700",
    color: GOLD,
  },

  // Categories
  categoriesRow: {
    paddingHorizontal: scale(20),
    gap: scale(8),
    paddingBottom: verticalScale(4),
  },
  categoriesRowUnderBanner: {
    paddingHorizontal: scale(20),
    gap: scale(8),
    paddingBottom: verticalScale(4),
    marginTop: verticalScale(16),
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

  // Banner Section
  bannerSection: { marginTop: verticalScale(16) },
  bannerScroll: { paddingHorizontal: scale(20) },
  bannerCard: {
    width: BANNER_WIDTH,
    borderRadius: scale(20),
    marginRight: scale(12),
    overflow: "hidden",
    position: "relative",
  },
  bannerAccentCircle: {
    position: "absolute",
    top: -scale(30),
    right: -scale(30),
    width: scale(160),
    height: scale(160),
    borderRadius: scale(80),
  },
  bannerAccentCircleSmall: {
    position: "absolute",
    bottom: -scale(20),
    left: scale(60),
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
  },
  bannerContent: {
    padding: scale(24),
    minHeight: verticalScale(160),
    justifyContent: "center",
  },
  bannerTitle: {
    fontSize: scale(24),
    fontWeight: "800",
    color: "#fff",
    lineHeight: scale(30),
    marginBottom: verticalScale(6),
  },
  bannerSubtitle: {
    fontSize: scale(13),
    color: "rgba(255,255,255,0.7)",
    marginBottom: verticalScale(16),
    lineHeight: scale(18),
  },
  bannerCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    borderRadius: scale(10),
    gap: scale(6),
  },
  bannerCtaText: { fontSize: scale(13), fontWeight: "700" },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(12),
    gap: scale(6),
  },
  dot: {
    width: scale(7),
    height: scale(7),
    borderRadius: scale(4),
    backgroundColor: "#ddd",
  },
  dotActive: { width: scale(22), backgroundColor: GOLD },

  // Products Section
  section: { marginTop: verticalScale(32) },
  promoSection: { marginTop: verticalScale(28) },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(12),
  },
  sectionTitle: { fontSize: scale(18), fontWeight: "700", color: "#1a1a1a" },
  sectionSubtitle: {
    fontSize: scale(11),
    color: "#aaa",
    marginTop: verticalScale(2),
  },
  seeAllText: { fontSize: scale(13), fontWeight: "600", color: GOLD },
  productsScroll: {
    paddingHorizontal: scale(12),
    paddingBottom: verticalScale(8),
  },

  // Empty State
  emptyState: { alignItems: "center", paddingVertical: verticalScale(40) },
  emptyTitle: {
    fontSize: scale(16),
    fontWeight: "600",
    color: "#999",
    marginTop: verticalScale(12),
  },
  emptySubtitle: {
    fontSize: scale(12),
    color: "#ccc",
    marginTop: verticalScale(4),
  },

  // Bottom Spacer
  bottomSpacer: { height: verticalScale(100) },
});