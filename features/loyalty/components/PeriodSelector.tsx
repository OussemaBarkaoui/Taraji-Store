import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import type { LoyaltyPeriod } from "../types/loyalty";
import { periodSelectorStyles as styles } from "./PeriodSelector.styles";

const OPTIONS: { value: LoyaltyPeriod; labelKey: string }[] = [
  { value: "all-time", labelKey: "loyalty.allTime" },
  { value: "monthly", labelKey: "loyalty.monthly" },
  { value: "weekly", labelKey: "loyalty.weekly" },
];

interface Props {
  value: LoyaltyPeriod;
  onChange: (period: LoyaltyPeriod) => void;
}

export function PeriodSelector({ value, onChange }: Props) {
  const { t } = useTranslation();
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
              {t(opt.labelKey)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
