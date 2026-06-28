import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function RecommendedFullScreen() {
  const { t } = useTranslation();
  return <ProductRailScreen title={t("home.recommendedForYou")} />;
}
