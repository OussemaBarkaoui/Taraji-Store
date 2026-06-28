import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function LimitedEditionFullScreen() {
  const { t } = useTranslation();
  return (
    <ProductRailScreen
      title={t("home.limitedEdition")}
      baseFilters={{ limitedEdition: true }}
      emptyTitle={t("home.noLimited")}
      emptySubtitle={t("home.dropsComingSoon")}
    />
  );
}
