import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scale } from "@/shared/utils/responsive";
import { collectionScreenStyles as s } from "../screens/CollectionScreen.styles";

export type SortOption = "none" | "priceLow" | "priceHigh";

type Props = {
  visible: boolean;
  onClose: () => void;
  /** Empty string = no min set. The parent parses on submit. */
  minPrice: string;
  maxPrice: string;
  onChangeMin: (text: string) => void;
  onChangeMax: (text: string) => void;
  sortBy: SortOption;
  onChangeSort: (option: SortOption) => void;
  onReset: () => void;
};

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "None", value: "none" },
  { label: "Price: Low to High", value: "priceLow" },
  { label: "Price: High to Low", value: "priceHigh" },
];

/**
 * Bottom-sheet style filter modal — price range + sort.
 *
 * The state is owned by the parent so this stays a controlled, pure UI shell:
 * easier to test, and the parent can persist filters across modal opens.
 */
export default function CollectionFilterModal({
  visible,
  onClose,
  minPrice,
  maxPrice,
  onChangeMin,
  onChangeMax,
  sortBy,
  onChangeSort,
  onReset,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={s.modalOverlay}>
        <View style={s.filterModal}>
          <View style={s.filterModalHeader}>
            <Text style={s.filterModalTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={scale(24)} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={s.filterModalContent}
          >
            {/* Price Range */}
            <View style={s.filterSection}>
              <Text style={s.filterSectionTitle}>Price Range</Text>
              <View style={s.priceInputsRow}>
                <View style={s.priceInputWrapper}>
                  <Text style={s.priceLabel}>Min</Text>
                  <TextInput
                    style={s.priceInput}
                    placeholder="0"
                    placeholderTextColor="#ccc"
                    keyboardType="decimal-pad"
                    value={minPrice}
                    onChangeText={onChangeMin}
                  />
                </View>
                <View style={s.priceDash}>
                  <Text style={s.priceDashText}>-</Text>
                </View>
                <View style={s.priceInputWrapper}>
                  <Text style={s.priceLabel}>Max</Text>
                  <TextInput
                    style={s.priceInput}
                    placeholder="999999"
                    placeholderTextColor="#ccc"
                    keyboardType="decimal-pad"
                    value={maxPrice}
                    onChangeText={onChangeMax}
                  />
                </View>
              </View>
            </View>

            {/* Sort */}
            <View style={s.filterSection}>
              <Text style={s.filterSectionTitle}>Sort By</Text>
              {SORT_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={s.sortOption}
                  onPress={() => onChangeSort(option.value)}
                >
                  <View
                    style={[
                      s.sortRadio,
                      sortBy === option.value && s.sortRadioActive,
                    ]}
                  >
                    {sortBy === option.value && (
                      <View style={s.sortRadioDot} />
                    )}
                  </View>
                  <Text style={s.sortOptionText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={s.filterModalFooter}>
            <TouchableOpacity style={s.resetButton} onPress={onReset}>
              <Text style={s.resetButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.applyButton} onPress={onClose}>
              <Text style={s.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
