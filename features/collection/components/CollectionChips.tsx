import { ScrollView, Text, TouchableOpacity } from "react-native";
import { collectionScreenStyles as s } from "../screens/CollectionScreen.styles";

type Props = {
  /** Labels to render — first is conventionally `"All"`. */
  names: readonly string[];
  selected: string;
  onSelect: (name: string) => void;
};

/** Horizontal pill row that lets the user switch between collection labels. */
export default function CollectionChips({ names, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.chipsRow}
    >
      {names.map((name) => {
        const isActive = selected === name;
        return (
          <TouchableOpacity
            key={name}
            style={[s.chip, isActive && s.chipActive]}
            activeOpacity={0.7}
            onPress={() => onSelect(name)}
          >
            <Text style={[s.chipLabel, isActive && s.chipLabelActive]}>
              {name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
