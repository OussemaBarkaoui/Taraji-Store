import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function DiscountFullScreen() {
  const { t } = useTranslation();
  return (
    <ProductRailScreen
      title={t("home.onDiscount")}
      baseFilters={{ discounted: true }}
      emptyTitle={t("home.noDiscounts")}
      emptySubtitle={t("home.dealsComingSoon")}
    />
  );
}
