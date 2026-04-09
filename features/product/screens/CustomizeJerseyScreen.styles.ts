import { Dimensions, StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export const GOLD = "#f9b418";
export const DARK_RED = "#9b1917";
export const BLACK = "#111";
export { SCREEN_WIDTH };

export const customizeStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0d0f14",
  },

  // ── Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(12),
  },
  backBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: scale(17),
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.3,
  },
  resetBtn: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(8),
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  resetText: {
    fontSize: scale(12),
    fontWeight: "600",
    color: GOLD,
  },

  // ── Jersey Preview
  jerseySection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    position: "relative",
  },
  jerseyGlow: {
    position: "absolute",
    width: SCREEN_WIDTH * 0.6,
    height: SCREEN_WIDTH * 0.6,
    borderRadius: SCREEN_WIDTH * 0.3,
    left: SCREEN_WIDTH * 0.05,
    top: verticalScale(20),
  },

  // Back jersey (main)
  jerseyBackWrap: {
    width: SCREEN_WIDTH * 0.70,
    height: SCREEN_WIDTH * 0.68,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  jerseyImage: {
    width: "100%",
    height: "100%",
  },

  // Name + Number overlay — positioned higher
  jerseyNameOverlay: {
    position: "absolute",
    top: "18%",
    alignItems: "center",
    width: "100%",
  },
  // Arc container for the name letters
  arcContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    height: scale(28),
    marginBottom: verticalScale(0),
  },
  arcLetter: {
    fontSize: scale(14),
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    textAlign: "center",
  },
  jerseyNumberText: {
    fontSize: scale(46),
    fontWeight: "900",
    color: "#fff",
    lineHeight: scale(50),
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 8,
    marginTop: verticalScale(-2),
  },

  // Side jersey with CAF badge
  jerseySideWrap: {
    width: SCREEN_WIDTH * 0.70,
    height: SCREEN_WIDTH * 0.68,
    position: "relative",
    marginLeft: -scale(90),
    zIndex: 1,
  },
  jerseySideImage: {
    width: "100%",
    height: "100%",
  },
  cafBadgeWrap: {
    position: "absolute",
    top: "25%",
    left: "38%",
    width: scale(40),
    height: scale(38),
    alignItems: "center",
    justifyContent: "center",
  },
  cafBadge: {
    width: "60%",
    height: "100%",
  },

  // ── CAF Toggle
  cafToggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8f8f8",
    borderRadius: scale(16),
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(16),
    borderWidth: 2,
    borderColor: "#f0f0f0",
  },
  cafToggleRowActive: {
    borderColor: GOLD + "55",
    backgroundColor: "#fffdf5",
  },
  cafToggleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    flex: 1,
  },
  cafToggleIcon: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cafToggleIconImage: {
    width: scale(24),
    height: scale(24),
  },
  cafToggleInfo: {
    flex: 1,
  },
  cafToggleTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: BLACK,
  },
  cafToggleSub: {
    fontSize: scale(11),
    color: "#999",
    fontWeight: "500",
    marginTop: verticalScale(1),
  },
  cafToggleFee: {
    fontWeight: "800",
    color: DARK_RED,
  },
  // Toggle switch
  toggleTrack: {
    width: scale(48),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "#ddd",
    justifyContent: "center",
    paddingHorizontal: scale(3),
  },
  toggleTrackActive: {
    backgroundColor: GOLD,
  },
  toggleThumb: {
    width: scale(22),
    height: scale(22),
    borderRadius: scale(11),
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },

  // ── Form Panel
  formPanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(30),
    borderTopRightRadius: scale(30),
    paddingTop: verticalScale(24),
    paddingHorizontal: scale(24),
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  formScrollContent: {
    paddingBottom: verticalScale(120),
  },
  dragHandle: {
    width: scale(40),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: "#e0e0e0",
    alignSelf: "center",
    marginBottom: verticalScale(20),
  },

  // ── Input Group
  inputGroup: {
    marginBottom: verticalScale(20),
  },
  inputLabel: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#999",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: verticalScale(8),
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: scale(16),
    borderWidth: 2,
    borderColor: "#f0f0f0",
    paddingHorizontal: scale(16),
    height: verticalScale(52),
    gap: scale(12),
  },
  inputWrapFocused: {
    borderColor: GOLD,
    backgroundColor: "#fffdf5",
  },
  input: {
    flex: 1,
    fontSize: scale(16),
    fontWeight: "700",
    color: BLACK,
    paddingVertical: 0,
  },
  inputHint: {
    fontSize: scale(11),
    color: "#bbb",
    marginTop: verticalScale(6),
    marginLeft: scale(4),
  },

  // ── Number Picker
  numberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  numberInputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: scale(16),
    borderWidth: 2,
    borderColor: "#f0f0f0",
    paddingHorizontal: scale(16),
    height: verticalScale(52),
    gap: scale(12),
  },
  numberInputWrapFocused: {
    borderColor: GOLD,
    backgroundColor: "#fffdf5",
  },
  numberInput: {
    flex: 1,
    fontSize: scale(24),
    fontWeight: "900",
    color: BLACK,
    paddingVertical: 0,
    textAlign: "center",
    letterSpacing: 4,
  },
  numberBtnCol: {
    gap: verticalScale(8),
  },
  numberBtn: {
    width: scale(44),
    height: verticalScale(22),
    borderRadius: scale(10),
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  numberBtnActive: {
    backgroundColor: GOLD,
  },

  // ── Quick Numbers
  quickNumbersRow: {
    flexDirection: "row",
    gap: scale(8),
    marginTop: verticalScale(10),
  },
  quickNumberChip: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(12),
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  quickNumberChipActive: {
    backgroundColor: GOLD + "18",
    borderColor: GOLD,
  },
  quickNumberText: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#777",
  },
  quickNumberTextActive: {
    color: DARK_RED,
  },

  // ── Preview Badge
  previewBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    backgroundColor: "#f8f8f8",
    borderRadius: scale(14),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(16),
    marginTop: verticalScale(8),
    marginBottom: verticalScale(4),
  },
  previewBadgeText: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#555",
  },
  previewBadgeHighlight: {
    fontWeight: "900",
    color: DARK_RED,
  },

  // ── Bottom CTA
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(34),
    gap: scale(12),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  priceCol: {
    gap: verticalScale(2),
  },
  priceLabel: {
    fontSize: scale(11),
    color: "#999",
    fontWeight: "600",
  },
  priceValue: {
    fontSize: scale(20),
    fontWeight: "900",
    color: BLACK,
  },
  priceCurrency: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#999",
  },
  addToCartBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: scale(16),
    paddingVertical: verticalScale(16),
    gap: scale(8),
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addToCartText: {
    fontSize: scale(15),
    fontWeight: "800",
    color: DARK_RED,
  },
});
