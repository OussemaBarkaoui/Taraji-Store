import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function ForKidsFullScreen() {
  const { t } = useTranslation();
  // Kids products carry an explicit "Kids" category — a single filter returns
  // exactly the kids catalog (no leaf expansion, which would leak adult items).
  return (
    <ProductRailScreen
      title={t("home.forKids")}
      baseFilters={{ categories: ["Kids"] }}
    />
  );
}
