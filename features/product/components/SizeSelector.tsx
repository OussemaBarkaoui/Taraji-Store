import { Text, TouchableOpacity, View } from "react-native";
import { sizeSelectorStyles as styles } from "./SizeSelector.styles";

type SizeSelectorProps = {
  sizes: string[];
  selectedSize: string;
  onSelectSize: (size: string) => void;
};

export function SizeSelector({
  sizes,
  selectedSize,
  onSelectSize,
}: SizeSelectorProps) {
  if (sizes.length === 0) return null;

  return (
    <>
      <Text style={styles.sectionLabel}>Sizes</Text>
      <View style={styles.sizeRow}>
        {sizes.map((size) => {
          const isActive = selectedSize === size;
          return (
            <TouchableOpacity
              key={size}
              style={[styles.sizeChip, isActive && styles.sizeChipActive]}
              activeOpacity={0.7}
              onPress={() => onSelectSize(size)}
            >
              <Text style={[styles.sizeText, isActive && styles.sizeTextActive]}>
                {size}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
}
