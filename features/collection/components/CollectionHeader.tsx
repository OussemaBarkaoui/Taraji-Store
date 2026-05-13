import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import { collectionScreenStyles as s } from "../screens/CollectionScreen.styles";

type Props = {
  /** Active collection label — shown as the screen title. "All" → "Collections". */
  selectedCollection: string;
  /** Number of items currently rendered after all filters. */
  count: number;
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  onClearSearch: () => void;
  onPressBack: () => void;
  onPressFilter: () => void;
};

/** Dark hero header at the top of the Collection screen. */
export default function CollectionHeader({
  selectedCollection,
  count,
  searchQuery,
  onChangeSearch,
  onClearSearch,
  onPressBack,
  onPressFilter,
}: Props) {
  return (
    <View style={s.header}>
      <View style={s.headerTop}>
        <TouchableOpacity style={s.backButton} onPress={onPressBack}>
          <Ionicons name="chevron-back" size={scale(24)} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle} numberOfLines={1}>
          {selectedCollection === "All" ? "Collections" : selectedCollection}
        </Text>
        <Text style={s.headerCount}>
          {count} item{count !== 1 ? "s" : ""}
        </Text>
      </View>

      <View style={s.searchBar}>
        <Ionicons name="search" size={scale(18)} color="#999" />
        <TextInput
          style={s.searchInput}
          placeholder="Search in collection..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={onChangeSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={onClearSearch}>
            <Ionicons name="close-circle" size={scale(18)} color="#999" />
          </TouchableOpacity>
        )}
        <View style={s.searchDivider} />
        <TouchableOpacity style={s.filterButton} onPress={onPressFilter}>
          <Ionicons name="options-outline" size={scale(20)} color={GOLD} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
