import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { sizeSelectorStyles as styles } from "./SizeSelector.styles";

type SizeSelectorProps = {
  sizes: string[];
  selectedSize: string;
  onSelectSize: (size: string) => void;
  /**
   * Sizes in stock for the currently selected color. When provided, any size
   * NOT in this list is rendered disabled (greyed, not tappable). When omitted,
   * all are enabled (legacy behavior for responses without per-combo stock).
   */
  availableSizes?: string[];
};

export function SizeSelector({
  sizes,
  selectedSize,
  onSelectSize,
  availableSizes,
}: SizeSelectorProps) {
  const { t } = useTranslation();
  if (sizes.length === 0) return null;

  return (
    <>
      <Text style={styles.sectionLabel}>{t("product.sizes")}</Text>
      <View style={styles.sizeRow}>
        {sizes.map((size) => {
          const isActive = selectedSize === size;
          const isDisabled = availableSizes
            ? !availableSizes.includes(size)
            : false;
          return (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeChip,
                isActive && styles.sizeChipActive,
                isDisabled && styles.sizeChipDisabled,
              ]}
              activeOpacity={0.7}
              disabled={isDisabled}
              onPress={() => onSelectSize(size)}
            >
              <Text
                style={[
                  styles.sizeText,
                  isActive && styles.sizeTextActive,
                  isDisabled && styles.sizeTextDisabled,
                ]}
              >
                {size}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
}
