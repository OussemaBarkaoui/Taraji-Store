import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const GOLD = "#f9b418";
const DARK_RED = "#9b1917";

export const customCheckoutStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  // ── Header ──
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: verticalScale(55),
    paddingHorizontal: scale(24),
    paddingBottom: verticalScale(16),
    backgroundColor: "#111",
    borderBottomLeftRadius: scale(18),
    borderBottomRightRadius: scale(18),
  },
  headerTitle: {
    fontSize: scale(20),
    fontWeight: "700",
    color: "#fff",
  },

  // ── Step indicator ──
  stepIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(32),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(8),
    position: "relative",
  },
  stepItem: {
    alignItems: "center",
    zIndex: 1,
  },
  stepCircle: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: "#e8e8e8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(6),
  },
  stepCircleActive: {
    backgroundColor: GOLD,
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  stepCircleDone: {
    backgroundColor: "#2e7d32",
  },
  stepNum: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#999",
  },
  stepNumActive: {
    color: "#fff",
  },
  stepLabel: {
    fontSize: scale(11),
    fontWeight: "600",
    color: "#999",
  },
  stepLabelActive: {
    color: "#b08200",
    fontWeight: "700",
  },
  stepLabelDone: {
    color: "#2e7d32",
  },
  progressTrack: {
    position: "absolute",
    left: scale(48),
    right: scale(48),
    top: verticalScale(35),
    height: 3,
    backgroundColor: "#e8e8e8",
    borderRadius: 2,
    zIndex: 0,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2e7d32",
    borderRadius: 2,
  },

  // ── Scroll ──
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(8),
  },
  scrollBottomSpacer: {
    height: verticalScale(20),
  },

  // ── Section ──
  section: {
    paddingTop: verticalScale(8),
  },
  sectionTitle: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: verticalScale(4),
  },
  sectionSubtitle: {
    fontSize: scale(12),
    color: "#999",
    marginBottom: verticalScale(18),
  },

  // ── Warning banner ──
  warningBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff3e0",
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(16),
    borderWidth: 1.5,
    borderColor: "#ffe0b2",
    gap: scale(12),
  },
  warningTextWrap: {
    flex: 1,
  },
  warningTitle: {
    fontSize: scale(13),
    fontWeight: "800",
    color: "#e65100",
    marginBottom: verticalScale(4),
  },
  warningText: {
    fontSize: scale(12),
    color: "#bf360c",
    lineHeight: scale(18),
  },

  // ── Product summary card ──
  productCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(14),
    marginBottom: verticalScale(16),
    borderWidth: 1,
    borderColor: "#f0f0f0",
    gap: scale(12),
  },
  productImage: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(12),
    backgroundColor: "#f0f0f0",
  },
  productInfo: {
    flex: 1,
    justifyContent: "center",
  },
  productTitle: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(4),
  },
  productMeta: {
    fontSize: scale(12),
    color: "#888",
    marginBottom: verticalScale(2),
  },
  productPrice: {
    fontSize: scale(15),
    fontWeight: "800",
    color: DARK_RED,
    marginTop: verticalScale(4),
  },

  // ── Input fields ──
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: scale(12),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: "#eee",
    overflow: "hidden",
  },
  inputIcon: {
    paddingLeft: scale(14),
  },
  input: {
    flex: 1,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(14),
    fontSize: scale(14),
    color: "#1a1a1a",
  },
  rowInputs: {
    flexDirection: "row",
    gap: scale(10),
  },
  halfInput: {
    flex: 1,
  },

  // ── Delivery note ──
  deliveryNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    backgroundColor: "rgba(249,180,24,0.08)",
    borderRadius: scale(10),
    padding: scale(12),
    marginTop: verticalScale(6),
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.2)",
  },
  deliveryNoteText: {
    fontSize: scale(12),
    color: "#b08200",
    fontWeight: "600",
  },

  // ── Card form ──
  cardForm: {
    marginTop: verticalScale(6),
  },
  cardOnlyNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(14),
    borderWidth: 1.5,
    borderColor: GOLD,
  },
  cardOnlyNoteText: {
    flex: 1,
    fontSize: scale(12),
    color: "#555",
    fontWeight: "600",
    lineHeight: scale(18),
  },
  secureNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    marginTop: verticalScale(12),
  },
  secureNoteText: {
    fontSize: scale(11),
    color: "#2e7d32",
    fontWeight: "500",
  },

  // ── Review cards ──
  reviewCard: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  reviewCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(10),
  },
  reviewCardTitle: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#1a1a1a",
    flex: 1,
  },
  editLink: {
    fontSize: scale(12),
    fontWeight: "600",
    color: GOLD,
  },
  reviewText: {
    fontSize: scale(13),
    color: "#555",
    lineHeight: scale(20),
  },

  // ── Price summary ──
  priceSummary: {
    backgroundColor: "#fff",
    borderRadius: scale(14),
    padding: scale(16),
    marginBottom: verticalScale(12),
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  priceLabel: {
    fontSize: scale(13),
    color: "#888",
  },
  priceValue: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#333",
  },
  priceDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: verticalScale(6),
  },
  totalLabel: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#1a1a1a",
  },
  totalValue: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#1a1a1a",
  },

  // ── Bottom bar ──
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(14),
    paddingBottom: Platform.OS === "ios" ? verticalScale(30) : verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: "#eee",
    gap: scale(10),
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
  },
  backBtn: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(14),
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  nextBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    paddingVertical: verticalScale(16),
    borderRadius: scale(14),
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  nextBtnText: {
    fontSize: scale(15),
    fontWeight: "700",
    color: "#1a1a1a",
  },
  placeOrderBtn: {
    backgroundColor: "#1a1a1a",
  },
  placeOrderBtnText: {
    color: GOLD,
  },

  // ── Confirmation modal ──
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: scale(24),
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: scale(20),
    padding: scale(24),
    width: "100%",
    maxWidth: scale(340),
    alignItems: "center",
  },
  modalIconWrap: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: "#fff3e0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(16),
  },
  modalTitle: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#1a1a1a",
    textAlign: "center",
    marginBottom: verticalScale(10),
  },
  modalText: {
    fontSize: scale(13),
    color: "#666",
    textAlign: "center",
    lineHeight: scale(20),
    marginBottom: verticalScale(20),
  },
  modalBtnRow: {
    flexDirection: "row",
    gap: scale(12),
    width: "100%",
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: verticalScale(14),
    borderRadius: scale(12),
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCancelText: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#666",
  },
  modalConfirmBtn: {
    flex: 1,
    paddingVertical: verticalScale(14),
    borderRadius: scale(12),
    backgroundColor: DARK_RED,
    alignItems: "center",
    justifyContent: "center",
  },
  modalConfirmText: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#f9b418",
  },
});
