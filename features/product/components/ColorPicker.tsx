import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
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
  /**
   * Colors that have stock. When provided, any color NOT in this list is
   * rendered disabled (greyed, not tappable). When omitted, all are enabled
   * (legacy behavior for responses without per-combo stock).
   */
  availableColors?: string[];
};

/**
 * Returns true for any hex close enough to white that it would be invisible
 * on a white background. Uses ITU-R BT.601 luma — quick & good-enough.
 */
function isLight(hex: string): boolean {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join(""); // #fff → ffffff
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return false;
  const luma = 0.299 * r + 0.587 * g + 0.114 * b; // 0–255
  return luma > 230;
}

export function ColorPicker({
  options,
  selectedColor,
  onSelectColor,
  availableColors,
}: ColorPickerProps) {
  const { t } = useTranslation();
  const activeOption = options.find((c) => c.label === selectedColor);
  // Any near-white hex (e.g. #fff, #fafafa) would be invisible on the white
  // sheet bg. Compute perceived brightness and fall back to black above a
  // threshold. Catches #FFFFFF, #fafafa, light beiges, etc.
  const activeLabelColor = activeOption?.hex
    ? isLight(activeOption.hex)
      ? "#000"
      : activeOption.hex
    : undefined;

  return (
    <View style={styles.colorSection}>
      <Text style={styles.sectionLabel}>{t("product.color")}</Text>
      <View style={styles.colorRow}>
        {options.map((c) => {
          const isActive = c.label === selectedColor;
          const isDisabled = availableColors
            ? !availableColors.includes(c.label)
            : false;
          return (
            <TouchableOpacity
              key={c.label}
              onPress={() => onSelectColor(c.label)}
              activeOpacity={0.8}
              disabled={isDisabled}
              style={[
                styles.colorSwatch,
                { backgroundColor: c.hex },
                isActive && styles.colorSwatchActive,
                isLight(c.hex) && styles.colorSwatchWhite,
                isDisabled && styles.colorSwatchDisabled,
              ]}
            >
              {isActive && (
                <Ionicons
                  name="checkmark"
                  size={scale(14)}
                  color={isLight(c.hex) ? "#333" : "#fff"}
                />
              )}
              {isDisabled && <View style={styles.colorSwatchStrike} />}
            </TouchableOpacity>
          );
        })}
      </View>
      <Text
        style={[
          styles.colorLabel,
          activeLabelColor ? { color: activeLabelColor } : null,
        ]}
      >
        {selectedColor}
      </Text>
    </View>
  );
}
