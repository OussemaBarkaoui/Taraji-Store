import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { howToEarnStyles as styles } from "./HowToEarn.styles";

type Rule = {
  icon: keyof typeof Ionicons.glyphMap;
  titleKey: string;
  detailKey: string;
};

const RULES: Rule[] = [
  {
    icon: "cash-outline",
    titleKey: "loyalty.rule1Title",
    detailKey: "loyalty.rule1Detail",
  },
  {
    icon: "gift-outline",
    titleKey: "loyalty.rule2Title",
    detailKey: "loyalty.rule2Detail",
  },
  {
    icon: "checkmark-done-outline",
    titleKey: "loyalty.rule3Title",
    detailKey: "loyalty.rule3Detail",
  },
  {
    icon: "trophy-outline",
    titleKey: "loyalty.rule4Title",
    detailKey: "loyalty.rule4Detail",
  },
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function HowToEarn({ visible, onClose }: Props) {
  const { t } = useTranslation();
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
            <Text style={styles.title}>{t("loyalty.howToEarn")}</Text>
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
                key={r.titleKey}
                style={[styles.rule, i === RULES.length - 1 && styles.ruleLast]}
              >
                <View style={styles.ruleIcon}>
                  <Ionicons name={r.icon} size={scale(15)} color="#FBBF24" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ruleTitle}>{t(r.titleKey)}</Text>
                  <Text style={styles.ruleDetail}>{t(r.detailKey)}</Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.gotItBtn}
            activeOpacity={0.85}
            onPress={onClose}
          >
            <Text style={styles.gotItText}>{t("loyalty.gotIt")}</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
