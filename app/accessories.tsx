import { useTranslation } from "react-i18next";
import ProductRailScreen from "@/features/home/screens/ProductRailScreen";

export default function AccessoriesScreen() {
  const { t } = useTranslation();
  // No dedicated "accessories" category exists, so this rail is a saved search
  // — the stem "accessoire" matches accessoire/accessoires in title/description.
  return (
    <ProductRailScreen
      title={t("promoCards.giftsTitle")}
      baseFilters={{ q: "accessoire" }}
      emptyTitle={t("promoCards.giftsEmpty")}
      emptySubtitle={t("promoCards.giftsEmptySub")}
    />
  );
}
