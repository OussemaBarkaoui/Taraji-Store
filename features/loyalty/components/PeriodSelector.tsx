import { Text, TouchableOpacity, View } from "react-native";
import type { LoyaltyPeriod } from "../types/loyalty";
import { periodSelectorStyles as styles } from "./PeriodSelector.styles";

const OPTIONS: { value: LoyaltyPeriod; label: string }[] = [
  { value: "all-time", label: "All time" },
  { value: "monthly", label: "Monthly" },
  { value: "weekly", label: "Weekly" },
];

interface Props {
  value: LoyaltyPeriod;
  onChange: (period: LoyaltyPeriod) => void;
}

export function PeriodSelector({ value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {OPTIONS.map((opt) => {
        const active = opt.value === value;
        return (
          <TouchableOpacity
            key={opt.value}
            style={[styles.pill, active && styles.pillActive]}
            onPress={() => onChange(opt.value)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.pillText,
                active && styles.pillTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
