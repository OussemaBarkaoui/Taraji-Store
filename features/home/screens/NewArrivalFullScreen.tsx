import { useTranslation } from "react-i18next";
import ProductRailScreen from "./ProductRailScreen";

export default function NewArrivalFullScreen() {
  const { t } = useTranslation();
  return <ProductRailScreen title={t("home.newArrival")} defaultSort="newest" />;
}
