import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { orderTabsStyles as styles } from "./OrderTabs.styles";

export type OrderTabKey = "rewards" | "ranking" | "orders";

type TabDef = {
  key: OrderTabKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const TABS: TabDef[] = [
  { key: "orders", label: "My Orders", icon: "receipt" },
  { key: "rewards", label: "Rewards", icon: "star" },
  { key: "ranking", label: "Ranking", icon: "trophy" },
];

type Props = {
  value: OrderTabKey;
  onChange: (key: OrderTabKey) => void;
};

/**
 * Segmented control that splits the Orders hub into three focused views
 * (Rewards / Ranking / My Orders) so the screen isn't one endless scroll.
 */
export function OrderTabs({ value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {TABS.map((tab) => {
        const active = tab.key === value;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, active && styles.tabActive]}
            activeOpacity={0.85}
            onPress={() => onChange(tab.key)}
          >
            <Ionicons
              name={tab.icon}
              size={scale(15)}
              color={active ? COLORS.GOLD : "#888"}
            />
            <Text style={[styles.tabText, active && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
