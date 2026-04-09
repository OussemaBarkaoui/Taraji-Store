import { Dimensions, StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const SCREEN_WIDTH = Dimensions.get("window").width;
export const HERO_HEIGHT = verticalScale(340);

export const heroCarouselStyles = StyleSheet.create({
  heroWrapper: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    marginBottom: verticalScale(14),
  },
  heroScroll: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
  },
  heroSlide: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    paddingHorizontal: scale(20),
    justifyContent: "center",
    alignItems: "center",
  },
  heroImageContainer: {
    width: "100%",
    height: "100%",
    backgroundColor: "#f5f5f5",
    borderRadius: scale(24),
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  heroImage: {
    width: "90%",
    height: "90%",
  },
  counterBadge: {
    position: "absolute",
    top: verticalScale(14),
    right: scale(32),
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: scale(20),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
  },
  counterText: {
    color: "#fff",
    fontSize: scale(11),
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  dotsRow: {
    position: "absolute",
    bottom: verticalScale(10),
    alignSelf: "center",
    flexDirection: "row",
    gap: scale(6),
  },
  dot: {
    height: scale(6),
    borderRadius: scale(3),
  },
  dotActive: {
    width: scale(20),
    backgroundColor: "#f9b418",
  },
  dotInactive: {
    width: scale(6),
    backgroundColor: "rgba(0,0,0,0.2)",
  },
});
