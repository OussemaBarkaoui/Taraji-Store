import { Platform, StyleSheet, View } from "react-native";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vw,
} from "@/shared/utils/responsive";
import ShimmerBlock from "@/shared/components/ShimmerBlock";

const CARD_W = vw(46);
const CARD_RADIUS = moderateScale(20);

/**
 * Shimmer placeholder for `ProductCard`. Used by all horizontal rails on the
 * home screen (NewArrival, BestSellers, ForKids, Recommended).
 *
 * Width / height / image proportions mirror `ProductCard.styles.ts` so a row
 * of skeletons occupies the same space as the real cards once they load.
 */
export default function ProductCardSkeleton() {
  return (
    <View style={s.card}>
      <ShimmerBlock style={s.image} />

      <View style={s.infoBar}>
        <ShimmerBlock style={s.titleBar} />

        <View style={s.colorsRow}>
          <ShimmerBlock style={s.dot} />
          <ShimmerBlock style={s.dot} />
          <ShimmerBlock style={s.dot} />
        </View>

        <ShimmerBlock style={s.priceBar} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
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
  image: {
    width: "100%",
    height: verticalScale(170),
  },
  infoBar: {
    paddingHorizontal: scale(10),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(10),
    backgroundColor: "#0d0d0d",
  },
  titleBar: {
    height: responsiveFontSize(13),
    width: "70%",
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
    height: responsiveFontSize(17),
    width: "50%",
    borderRadius: scale(4),
  },
});
