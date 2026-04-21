import { Dimensions, Platform, StyleSheet } from "react-native";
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
    paddingTop: Platform.OS === "ios" ? verticalScale(7) : verticalScale(52),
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
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(10),
    position: "relative",
  },
  jerseyGlow: {
    position: "absolute",
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
    borderRadius: SCREEN_WIDTH * 0.35,
    top: verticalScale(10),
  },

  // Jersey (single view)
  jerseyBackWrap: {
    width: SCREEN_WIDTH * 0.85,
    height: SCREEN_WIDTH * 0.85,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  flipBtn: {
    position: "absolute",
    bottom: verticalScale(50),
    right: scale(20),
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  jerseyImage: {
    width: "100%",
    height: "100%",
  },
  jerseyImageStacked: {
    position: "absolute",
    top: 0,
    left: 0,
  },

  // Name + Number overlay — positioned higher
  jerseyNameOverlay: {
    position: "absolute",
    top: "25%",
    alignItems: "center",
    width: "50%",
  },
  jerseyNameText: {
    fontFamily: "BebasNeue",
    fontWeight: "400",
    fontStyle: "normal",
    color: "#fff",
    letterSpacing: 1.5,
    textAlign: "center",
    textTransform: "uppercase",
    right: scale(2.8),
  },
  jerseyNumberRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(-2),
    gap: scale(2),
    top: scale(15),
    right: scale(3),
  },
  jerseyDigitImage: {
    width: scale(30),
    height: scale(55),
    tintColor: "#fff",
  },

  // ── Form Panel
  formPanel: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(30),
    borderTopRightRadius: scale(30),
    marginTop: verticalScale(-40),
    paddingTop: verticalScale(24),
    paddingHorizontal: scale(24),
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    zIndex: 3,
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

  // ── Size Selector
  sizeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(8),
  },
  sizeChip: {
    minWidth: scale(48),
    height: scale(44),
    borderRadius: scale(12),
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "transparent",
    paddingHorizontal: scale(12),
  },
  sizeChipActive: {
    backgroundColor: GOLD + "18",
    borderColor: GOLD,
  },
  sizeChipText: {
    fontSize: scale(14),
    fontWeight: "800",
    color: "#777",
  },
  sizeChipTextActive: {
    color: DARK_RED,
  },

  // ── Champions League Badge Toggle
  badgeToggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8f8f8",
    borderRadius: scale(16),
    borderWidth: 2,
    borderColor: "#f0f0f0",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    gap: scale(12),
  },
  badgeToggleLogo: {
    width: scale(36),
    height: scale(44),
  },
  badgeToggleTextCol: {
    flex: 1,
    gap: verticalScale(2),
  },
  badgeToggleTitle: {
    fontSize: scale(14),
    fontWeight: "800",
    color: BLACK,
  },
  badgeToggleSubtitle: {
    fontSize: scale(11),
    color: "#999",
    fontWeight: "600",
  },
  badgeSwitch: {
    width: scale(46),
    height: scale(26),
    borderRadius: scale(13),
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    paddingHorizontal: scale(3),
  },
  badgeSwitchActive: {
    backgroundColor: GOLD,
  },
  badgeSwitchThumb: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  badgeSwitchThumbActive: {
    alignSelf: "flex-end",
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
    zIndex: 5,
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
  ctaCol: {
    flex: 1,
    flexDirection: "row",
    gap: scale(8),
  },
  addToCartBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: scale(14),
    paddingVertical: verticalScale(14),
    gap: scale(6),
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addToCartText: {
    fontSize: scale(13),
    fontWeight: "800",
    color: DARK_RED,
  },
  buyNowBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: scale(14),
    paddingVertical: verticalScale(14),
    gap: scale(6),
    elevation: 4,
    shadowColor: DARK_RED,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buyNowText: {
    fontSize: scale(13),
    fontWeight: "800",
    color: DARK_RED,
  },
  ctaDisabled: {
    backgroundColor: "#e5e5e5",
    shadowOpacity: 0,
    elevation: 0,
  },
  ctaDisabledText: {
    color: "#999",
  },

  // ── Added-to-cart toast ──
  toast: {
    position: "absolute",
    top: Platform.OS === "ios" ? verticalScale(60) : verticalScale(40),
    left: scale(20),
    right: scale(20),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    backgroundColor: "rgba(46,125,50,0.98)",
    borderRadius: scale(14),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
    zIndex: 50,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  toastText: {
    flex: 1,
    fontSize: scale(14),
    fontWeight: "700",
    color: "#fff",
  },
  toastLink: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: scale(8),
  },
  toastLinkText: {
    fontSize: scale(12),
    fontWeight: "800",
    color: "#fff",
  },
});
