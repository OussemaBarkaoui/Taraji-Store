import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import { colorPickerStyles as styles } from "./ColorPicker.styles";

type ColorOption = {
  label: string;
  hex: string;
};

type ColorPickerProps = {
  options: ColorOption[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
};

export function ColorPicker({
  options,
  selectedColor,
  onSelectColor,
}: ColorPickerProps) {
  const activeOption = options.find((c) => c.label === selectedColor);

  return (
    <View style={styles.colorSection}>
      <Text style={styles.sectionLabel}>Color</Text>
      <View style={styles.colorRow}>
        {options.map((c) => {
          const isActive = c.label === selectedColor;
          return (
            <TouchableOpacity
              key={c.label}
              onPress={() => onSelectColor(c.label)}
              activeOpacity={0.8}
              style={[
                styles.colorSwatch,
                { backgroundColor: c.hex },
                isActive && styles.colorSwatchActive,
                c.hex === "#FFFFFF" && styles.colorSwatchWhite,
              ]}
            >
              {isActive && (
                <Ionicons
                  name="checkmark"
                  size={scale(14)}
                  color={
                    c.hex === "#FFFFFF" || c.hex === "#f9b418" ? "#333" : "#fff"
                  }
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <Text
        style={[
          styles.colorLabel,
          activeOption && { color: activeOption.hex },
        ]}
      >
        {selectedColor}
      </Text>
    </View>
  );
}
