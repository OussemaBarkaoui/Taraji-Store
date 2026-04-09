import { Text, TouchableOpacity, View } from "react-native";
import { quantitySelectorStyles as styles } from "./QuantitySelector.styles";

type QuantitySelectorProps = {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
};

export function QuantitySelector({
  quantity,
  onDecrement,
  onIncrement,
}: QuantitySelectorProps) {
  return (
    <View style={styles.qtyWrapper}>
      <TouchableOpacity
        style={[styles.qtyBtn, quantity <= 1 && styles.qtyBtnDisabled]}
        onPress={onDecrement}
        activeOpacity={0.7}
      >
        <Text style={styles.qtyBtnText}>−</Text>
      </TouchableOpacity>
      <View style={styles.qtyDisplay}>
        <Text style={styles.qtyValue}>{quantity}</Text>
      </View>
      <TouchableOpacity
        style={styles.qtyBtn}
        onPress={onIncrement}
        activeOpacity={0.7}
      >
        <Text style={styles.qtyBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
