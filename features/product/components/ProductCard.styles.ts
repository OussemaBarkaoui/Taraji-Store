import { Platform, StyleSheet } from "react-native";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vw,
} from "@/shared/utils/responsive";

export const CARD_W = vw(46);
const CARD_RADIUS = moderateScale(20);

export const productCardStyles = StyleSheet.create({
  /* ── outer wrapper ── */
  card: {
    width: CARD_W,
    borderRadius: CARD_RADIUS,
    backgroundColor: "#0d0d0d",
    margin: scale(6),
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 20,
      },
      android: { elevation: 14 },
    }),
  },

  /* ── image section ── */
  imageWrap: {
    width: "100%",
    height: verticalScale(170),
    backgroundColor: "#1a1a1a",
    position: "relative",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },

  /* softer gradient, smaller footprint */
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "18%",
  },

  /* ── top row: badge left, heart right ── */
  topRow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: scale(10),
    paddingTop: verticalScale(10),
    zIndex: 5,
  },

  /* NEW / SALE / PROMO badge */
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(6),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(12),
    gap: scale(3),
  },
  badgeNew: {
    backgroundColor: "#f9b418",
  },
  badgeSale: {
    backgroundColor: "#f9b418",
  },
  badgeHot: {
    backgroundColor: "#d4a017",
  },
  badgeText: {
    color: "#0d0d0d",
    fontSize: responsiveFontSize(8),
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  /* heart button */
  heartBtn: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(17),
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.15)",
  },

  /* stock badge — bottom-left of image, on top of gradient */
  stockBadge: {
    position: "absolute",
    bottom: verticalScale(10),
    left: scale(10),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    paddingHorizontal: scale(7),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(10),
    backgroundColor: "rgba(0,0,0,0.55)",
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.25)",
    zIndex: 5,
  },
  stockDot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: "#5cb85c",
  },
  stockText: {
    color: "#f9b418",
    fontSize: responsiveFontSize(9),
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  /* ── rating — bottom-right of image ── */
  ratingBadge: {
    position: "absolute",
    bottom: verticalScale(10),
    right: scale(10),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(3),
    zIndex: 5,
  },
  ratingText: {
    color: "#f9b418",
    fontSize: responsiveFontSize(10),
    fontWeight: "700",
  },

  /* ── info section ── */
  infoBar: {
    paddingHorizontal: scale(10),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(10),
    backgroundColor: "#0d0d0d",
  },
  title: {
    fontSize: responsiveFontSize(13),
    fontWeight: "700",
    color: "#f9b418",
    letterSpacing: 0.15,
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
    fontSize: responsiveFontSize(17),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: -0.5,
  },
  currency: {
    fontSize: responsiveFontSize(10),
    fontWeight: "600",
    color: "rgba(249,180,24,0.55)",
    marginLeft: scale(2),
    letterSpacing: 0.4,
  },
  oldPrice: {
    fontSize: responsiveFontSize(11),
    fontWeight: "600",
    color: "rgb(223, 178, 73)",
    textDecorationLine: "line-through",
    marginLeft: scale(8),
  },
  oldCurrency: {
    fontSize: responsiveFontSize(8.5),
    fontWeight: "500",
    color: "rgba(249,180,24,0.35)",
    textDecorationLine: "line-through",
    marginLeft: scale(2),
  },
});
