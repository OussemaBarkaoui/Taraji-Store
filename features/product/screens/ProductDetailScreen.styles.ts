import { Dimensions, StyleSheet } from "react-native";
import { responsiveFontSize, scale, verticalScale } from "@/shared/utils/responsive";

export const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = Dimensions.get("window").height;
export const SHEET_HEIGHT = SCREEN_HEIGHT * 0.91;

export const GOLD = "#f9b418";
export const DARK_RED = "#9b1917";
export const RED = "#C8102E";

export const productDetailStyles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    height: SHEET_HEIGHT,
    backgroundColor: "#fff",
    borderTopLeftRadius: scale(28),
    borderTopRightRadius: scale(28),
    overflow: "hidden",
  },
  handleWrapper: {
    alignItems: "center",
    paddingVertical: verticalScale(12),
    zIndex: 10,
  },
  handle: {
    width: scale(40),
    height: 4,
    borderRadius: 2,
    backgroundColor: "#ddd",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: { fontSize: scale(16), color: "#333" },
  backLink: {
    marginTop: verticalScale(8),
    fontSize: scale(14),
    color: RED,
  },
  content: {
    paddingBottom: verticalScale(48),
  },

  // Body
  body: {
    paddingHorizontal: scale(20),
    gap: verticalScale(10),
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: scale(10),
    marginBottom: verticalScale(4),
  },
  title: {
    flexShrink: 1,
    fontSize: scale(20),
    fontWeight: "800",
    color: "#111",
    lineHeight: scale(28),
  },
  stockBadge: {
    backgroundColor: "#e8f5e9",
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    alignSelf: "flex-start",
    marginTop: verticalScale(3),
    flexShrink: 0,
  },
  stockBadgeText: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "#2e7d32",
  },
  stockBadgeSoldOut: {
    backgroundColor: "#ffebee",
  },
  stockBadgeTextSoldOut: {
    color: "#c62828",
  },
  stockBadgeLimited: {
    backgroundColor: "#fff8e1",
  },
  stockBadgeTextLimited: {
    color: "#b9770e",
  },
  sku: {
    fontSize: scale(12),
    color: "#999",
    marginBottom: verticalScale(10),
  },

  // Price + Quantity
  priceQtyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(4),
  },
  price: {
    fontSize: scale(26),
    fontWeight: "900",
    color: GOLD,
  },
  currency: {
    fontSize: scale(14),
    fontWeight: "600",
    color: GOLD,
  },

  sectionLabel: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "#aaa",
    marginTop: verticalScale(18),
    marginBottom: verticalScale(8),
    textTransform: "uppercase",
    letterSpacing: 1.4,
  },
  description: {
    fontSize: scale(14),
    color: "#555",
    lineHeight: scale(22),
  },

  // Action Row
  actionRow: {
    flexDirection: "row",
    gap: scale(12),
    marginTop: verticalScale(28),
  },
  soldOutEmpty: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    marginTop: verticalScale(28),
    paddingVertical: verticalScale(16),
    borderRadius: scale(16),
    backgroundColor: "#ffebee",
  },
  soldOutEmptyText: {
    color: "#c62828",
    fontSize: scale(14),
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  customizeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    borderRadius: scale(16),
    paddingVertical: verticalScale(17),
    paddingHorizontal: scale(20),
    borderWidth: 2,
    borderColor: GOLD,
    backgroundColor: "#111",
  },
  customizeButtonText: {
    color: GOLD,
    fontSize: scale(14),
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  addButton: {
    flex: 1,
    backgroundColor: GOLD,
    borderRadius: scale(16),
    paddingVertical: verticalScale(17),
    alignItems: "center",
    shadowColor: RED,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },
  addButtonText: {
    color: RED,
    fontSize: scale(16),
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  actionBtnDisabled: {
    backgroundColor: "#e5e5e5",
    borderColor: "#d0d0d0",
    shadowOpacity: 0,
    elevation: 0,
  },
  actionBtnDisabledText: {
    color: "#999",
  },
  oldPrice: {
    fontSize: responsiveFontSize(15),
    fontWeight: "600",
    color: "rgb(223, 178, 73)",
    textDecorationLine: "line-through",
    marginLeft: scale(8),
  },
});
