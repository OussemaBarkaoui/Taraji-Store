import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { scale } from "@/shared/utils/responsive";
import { collectionScreenStyles as s } from "../screens/CollectionScreen.styles";

/** Shown when the active filters resolve to zero products. */
export default function CollectionEmptyState() {
  const { t } = useTranslation();
  return (
    <View style={s.emptyState}>
      <Ionicons
        name="search-outline"
        size={scale(48)}
        color="#ddd"
        style={s.emptyIcon}
      />
      <Text style={s.emptyTitle}>{t("home.noProductsFound")}</Text>
      <Text style={s.emptySubtitle}>{t("home.tryDifferentCategory")}</Text>
    </View>
  );
}
