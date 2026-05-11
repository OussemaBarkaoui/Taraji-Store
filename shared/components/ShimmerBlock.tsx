import { StyleProp, ViewStyle } from "react-native";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
import { LinearGradient } from "expo-linear-gradient";

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

/** Dark-theme gradient stops tuned for #0d0d0d / #1a1a1a backgrounds. */
export const DARK_SHIMMER_COLORS = ["#1a1a1a", "#2a2a2a", "#1a1a1a"];

export const DEFAULT_SHIMMER_DURATION = 1100;

type Props = {
  style?: StyleProp<ViewStyle>;
  /** Override the default dark gradient stops. */
  colors?: string[];
  /** Sweep duration in ms. */
  duration?: number;
};

/**
 * Single shimmer rectangle. Sized + rounded via `style` (give it width/height
 * and any `borderRadius` you want). Always animated — pass `visible={false}`
 * is wired internally so the lib doesn't auto-hide it.
 *
 * Use this as a Lego brick for skeleton screens.
 */
export default function ShimmerBlock({
  style,
  colors = DARK_SHIMMER_COLORS,
  duration = DEFAULT_SHIMMER_DURATION,
}: Props) {
  return (
    <ShimmerPlaceholder
      visible={false}
      style={style}
      shimmerColors={colors}
      duration={duration}
    />
  );
}
