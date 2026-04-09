import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { profileMenuStyles as styles } from "./ProfileMenu.styles";

export type MenuItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle: string;
  onPress: () => void;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

type ProfileMenuProps = {
  sections: MenuSection[];
};

export function ProfileMenu({ sections }: ProfileMenuProps) {
  return (
    <>
      {sections.map((section) => (
        <View key={section.title} style={styles.menuSection}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.menuCard}>
            {section.items.map((item, index) => (
              <TouchableOpacity
                key={item.label}
                style={[
                  styles.menuItem,
                  index < section.items.length - 1 && styles.menuItemBorder,
                ]}
                activeOpacity={0.6}
                onPress={item.onPress}
              >
                <View style={styles.menuIconContainer}>
                  <Ionicons
                    name={item.icon}
                    size={scale(20)}
                    color="#f9b418"
                  />
                </View>
                <View style={styles.menuTextContainer}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={scale(18)}
                  color="#ccc"
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </>
  );
}
