import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";
import { orderTabsStyles as styles } from "./OrderTabs.styles";

export type OrderTabKey = "rewards" | "ranking" | "orders";

type TabDef = {
  key: OrderTabKey;
  labelKey: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const TABS: TabDef[] = [
  { key: "orders", labelKey: "orders.tabOrders", icon: "receipt" },
  { key: "rewards", labelKey: "orders.tabRewards", icon: "star" },
  { key: "ranking", labelKey: "orders.tabRanking", icon: "trophy" },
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
  const { t } = useTranslation();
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
            <Text
              style={[styles.tabText, active && styles.tabTextActive]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {t(tab.labelKey)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
