import { ScrollView, StyleSheet, View } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import ShimmerBlock from "@/shared/components/ShimmerBlock";

const PLACEHOLDER_COUNT = 5;

/** Shimmer placeholder for the home `CategoryRail` (5 gradient cards). */
export default function CategoryRailSkeleton() {
  return (
    <View>
      <View style={s.headerRow}>
        <ShimmerBlock style={s.titleBar} />
        <ShimmerBlock style={s.subtitleBar} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.row}
      >
        {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
          <ShimmerBlock key={`cat-sk-${i}`} style={s.card} />
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  headerRow: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(10),
    gap: verticalScale(6),
  },
  titleBar: {
    height: scale(18),
    width: scale(180),
    borderRadius: scale(4),
  },
  subtitleBar: {
    height: scale(12),
    width: scale(140),
    borderRadius: scale(4),
  },
  row: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(4),
    gap: scale(12),
  },
  card: {
    width: scale(140),
    height: verticalScale(160),
    borderRadius: scale(18),
  },
});
