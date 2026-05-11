import { StyleSheet, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { BANNER_WIDTH } from "@/shared/constants/Dimensions";
import ShimmerBlock from "@/shared/components/ShimmerBlock";

/**
 * Shimmer placeholder for `BannerCarousel`. Reserves the same vertical
 * footprint as the real carousel so the home screen doesn't jump when banners
 * resolve.
 */
export default function BannerCarouselSkeleton() {
  return (
    <View style={s.wrap}>
      <View style={s.scroll}>
        <ShimmerBlock style={s.card} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    marginTop: verticalScale(16),
  },
  scroll: {
    paddingHorizontal: scale(20),
  },
  card: {
    width: BANNER_WIDTH,
    height: verticalScale(160),
    borderRadius: scale(18),
  },
});
