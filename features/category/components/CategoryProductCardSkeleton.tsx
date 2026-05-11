import { StyleSheet, View } from "react-native";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
import { LinearGradient } from "expo-linear-gradient";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
} from "@/shared/utils/responsive";

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

/** Dark-theme gradient tuned to match the #0d0d0d / #1a1a1a card backgrounds. */
const SHIMMER_COLORS = ["#1a1a1a", "#2a2a2a", "#1a1a1a"];
const SHIMMER_DURATION = 1100;

/**
 * Shimmer placeholder for a single `CategoryProductCard`. Mirrors the real
 * card's shape — image area at the top, then a title bar, a row of color
 * dots, and a price bar.
 *
 * Note: `react-native-shimmer-placeholder` uses `visible` to mean "data
 * loaded, hide shimmer". We always pass `visible={false}` here because this
 * component IS the loading state — the real card is rendered separately.
 */
export default function CategoryProductCardSkeleton() {
  return (
    <View style={s.card}>
      {/* Image area */}
      <ShimmerPlaceholder
        visible={false}
        style={s.imageBlock}
        shimmerColors={SHIMMER_COLORS}
        duration={SHIMMER_DURATION}
      />

      {/* Info area */}
      <View style={s.infoBar}>
        <ShimmerPlaceholder
          visible={false}
          style={s.titleBar}
          shimmerColors={SHIMMER_COLORS}
          duration={SHIMMER_DURATION}
        />

        <View style={s.colorsRow}>
          <ShimmerPlaceholder
            visible={false}
            style={s.dot}
            shimmerColors={SHIMMER_COLORS}
            duration={SHIMMER_DURATION}
          />
          <ShimmerPlaceholder
            visible={false}
            style={s.dot}
            shimmerColors={SHIMMER_COLORS}
            duration={SHIMMER_DURATION}
          />
          <ShimmerPlaceholder
            visible={false}
            style={s.dot}
            shimmerColors={SHIMMER_COLORS}
            duration={SHIMMER_DURATION}
          />
        </View>

        <ShimmerPlaceholder
          visible={false}
          style={s.priceBar}
          shimmerColors={SHIMMER_COLORS}
          duration={SHIMMER_DURATION}
        />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: moderateScale(16),
    backgroundColor: "#0d0d0d",
    overflow: "hidden",
  },
  imageBlock: {
    width: "100%",
    height: verticalScale(140),
  },
  infoBar: {
    paddingHorizontal: scale(8),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(10),
    backgroundColor: "#0d0d0d",
  },
  titleBar: {
    height: responsiveFontSize(12),
    width: "75%",
    borderRadius: scale(4),
    marginBottom: verticalScale(8),
  },
  colorsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    height: scale(10),
    marginBottom: verticalScale(8),
  },
  dot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
  },
  priceBar: {
    height: responsiveFontSize(16),
    width: "45%",
    borderRadius: scale(4),
  },
});
