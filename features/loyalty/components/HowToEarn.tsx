import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { howToEarnStyles as styles } from "./HowToEarn.styles";

type Rule = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  detail: string;
};

const RULES: Rule[] = [
  {
    icon: "cash-outline",
    title: "1 TND = 1 point",
    detail: "Earn points on every order's subtotal.",
  },
  {
    icon: "gift-outline",
    title: "+50 welcome bonus",
    detail: "Awarded once when you create your account.",
  },
  {
    icon: "checkmark-done-outline",
    title: "Points unlock at delivery",
    detail: "Pending until your order is marked as delivered.",
  },
  {
    icon: "trophy-outline",
    title: "Top collector wins",
    detail: "The #1 ranked supporter takes the season prize.",
  },
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function HowToEarn({ visible, onClose }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Stop touches inside the card from closing the modal. */}
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <View style={styles.headerRow}>
            <View style={styles.iconBadge}>
              <Ionicons
                name="help-circle-outline"
                size={scale(20)}
                color="#FBBF24"
              />
            </View>
            <Text style={styles.title}>How to earn points</Text>
            <TouchableOpacity
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={onClose}
            >
              <Ionicons
                name="close"
                size={scale(20)}
                color="rgba(255,255,255,0.55)"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.list}>
            {RULES.map((r, i) => (
              <View
                key={r.title}
                style={[styles.rule, i === RULES.length - 1 && styles.ruleLast]}
              >
                <View style={styles.ruleIcon}>
                  <Ionicons name={r.icon} size={scale(15)} color="#FBBF24" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ruleTitle}>{r.title}</Text>
                  <Text style={styles.ruleDetail}>{r.detail}</Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.gotItBtn}
            activeOpacity={0.85}
            onPress={onClose}
          >
            <Text style={styles.gotItText}>GOT IT</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
