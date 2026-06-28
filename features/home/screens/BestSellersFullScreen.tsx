import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function BestSellersFullScreen() {
  const { t } = useTranslation();
  // Real best-sellers from order data — no "newest" fallback. User price sort
  // overrides the ranking inside the template.
  return (
    <ProductRailScreen title={t("home.bestSellers")} defaultSort="best_sellers" />
  );
}
