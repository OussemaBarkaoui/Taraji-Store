import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import { GOLD } from "@/shared/constants/Colors";

export const bannerCarouselStyles = StyleSheet.create({
  wrap: {
    marginTop: verticalScale(16),
  },
  scroll: {
    paddingHorizontal: scale(20),
    gap: scale(12),
  },
  card: {
    width: BANNER_WIDTH,
    height: verticalScale(160),
    borderRadius: scale(18),
    overflow: "hidden",
    backgroundColor: "#1a1a1a",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: scale(6),
    marginTop: verticalScale(10),
  },
  dot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  dotActive: {
    width: scale(18),
    backgroundColor: GOLD,
  },
});
