import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scale } from "@/shared/utils/responsive";
import { collectionScreenStyles as s } from "../screens/CollectionScreen.styles";

/** Shown when the active filters resolve to zero products. */
export default function CollectionEmptyState() {
  return (
    <View style={s.emptyState}>
      <Ionicons
        name="search-outline"
        size={scale(48)}
        color="#ddd"
        style={s.emptyIcon}
      />
      <Text style={s.emptyTitle}>No products found</Text>
      <Text style={s.emptySubtitle}>
        Try a different collection or search term
      </Text>
    </View>
  );
}
