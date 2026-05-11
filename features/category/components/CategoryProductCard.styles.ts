import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
} from "@/shared/utils/responsive";

export const categoryProductCardStyles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: moderateScale(16),
    backgroundColor: "#0d0d0d",
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: { elevation: 10 },
    }),
  },

  imageWrap: {
    width: "100%",
    height: verticalScale(140),
    backgroundColor: "#1a1a1a",
    position: "relative",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "18%",
  },

  topRow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: scale(8),
    paddingTop: verticalScale(8),
    zIndex: 5,
  },

  heartBtn: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.15)",
  },

  /* ── info section ── */
  infoBar: {
    paddingHorizontal: scale(8),
    paddingTop: verticalScale(7),
    paddingBottom: verticalScale(9),
    backgroundColor: "#0d0d0d",
  },
  title: {
    fontSize: responsiveFontSize(11),
    fontWeight: "700",
    color: "#f9b418",
    letterSpacing: 0.1,
    marginBottom: verticalScale(4),
  },

  /* color swatches row */
  colorsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    height: scale(10),
    marginBottom: verticalScale(6),
  },
  colorDot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.3)",
  },
  colorMore: {
    fontSize: responsiveFontSize(9),
    fontWeight: "600",
    color: "rgba(249,180,24,0.55)",
    marginLeft: scale(2),
  },

  /* price row — inline current + optional discount */
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
  },
  price: {
    fontSize: responsiveFontSize(14),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: -0.3,
  },
  currency: {
    fontSize: responsiveFontSize(8.5),
    fontWeight: "600",
    color: "rgba(249,180,24,0.55)",
    marginLeft: scale(2),
  },
  oldPrice: {
    fontSize: responsiveFontSize(10),
    fontWeight: "600",
    color: "rgb(223, 178, 73)",
    textDecorationLine: "line-through",
    marginLeft: scale(8),
  },
  oldCurrency: {
    fontSize: responsiveFontSize(8),
    fontWeight: "500",
    color: "rgba(249,180,24,0.35)",
    textDecorationLine: "line-through",
    marginLeft: scale(2),
  },
});
