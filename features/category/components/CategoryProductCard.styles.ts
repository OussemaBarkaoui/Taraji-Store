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
    height: "30%",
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

  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(7),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(14),
    gap: scale(3),
    backgroundColor: "#f9b418",
  },
  badgeText: {
    color: "#0d0d0d",
    fontSize: responsiveFontSize(8),
    fontWeight: "800",
    letterSpacing: 0.6,
    textTransform: "uppercase",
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

  stockBadge: {
    position: "absolute",
    bottom: verticalScale(8),
    left: scale(8),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(3),
    zIndex: 5,
  },
  stockDot: {
    width: scale(4),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: "#5cb85c",
  },
  stockText: {
    color: "rgba(249,180,24,0.65)",
    fontSize: responsiveFontSize(8),
    fontWeight: "600",
  },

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
    marginBottom: verticalScale(1),
  },
  subtitle: {
    fontSize: responsiveFontSize(8.5),
    fontWeight: "500",
    color: "rgba(249,180,24,0.35)",
    letterSpacing: 0.3,
    marginBottom: verticalScale(6),
    textTransform: "uppercase",
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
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

  cartBtn: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(9),
    backgroundColor: "#f9b418",
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#f9b418",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
      },
      android: { elevation: 6 },
    }),
  },
});
