import { Ionicons } from "@expo/vector-icons";
import { Animated, Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { checkoutStyles as s } from "../screen/checkoutScreen.styles";

type Props = {
  steps: string[];
  step: number;
  progressWidth: Animated.AnimatedInterpolation<string | number>;
};

/** The Shipping → Payment → Review stepper with the animated progress bar. */
export function CheckoutStepIndicator({ steps, step, progressWidth }: Props) {
  return (
    <View style={s.stepIndicator}>
      {steps.map((label, i) => {
        const done = i < step;
        const active = i === step;
        return (
          <View key={label} style={s.stepItem}>
            <View
              style={[
                s.stepCircle,
                active && s.stepCircleActive,
                done && s.stepCircleDone,
              ]}
            >
              {done ? (
                <Ionicons name="checkmark" size={scale(14)} color="#fff" />
              ) : (
                <Text style={[s.stepNum, active && s.stepNumActive]}>{i + 1}</Text>
              )}
            </View>
            <Text
              style={[
                s.stepLabel,
                active && s.stepLabelActive,
                done && s.stepLabelDone,
              ]}
            >
              {label}
            </Text>
          </View>
        );
      })}
      <View style={s.progressTrack}>
        <Animated.View style={[s.progressFill, { width: progressWidth }]} />
      </View>
    </View>
  );
}
