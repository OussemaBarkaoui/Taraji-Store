import ProductRailScreen from "./ProductRailScreen";

export default function ForKidsFullScreen() {
  // Kids products carry an explicit "Kids" category — a single filter returns
  // exactly the kids catalog (no leaf expansion, which would leak adult items).
  return (
    <ProductRailScreen title="For Kids" baseFilters={{ categories: ["Kids"] }} />
  );
}
