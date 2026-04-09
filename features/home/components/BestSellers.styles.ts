import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { GOLD, RED } from "@/shared/constants/Colors";

export const bestSellersStyles = StyleSheet.create({
  section: { marginTop: verticalScale(24) },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(12),
  },
  title: { fontSize: scale(18), fontWeight: "700", color: "#1a1a1a" },
  subtitle: { fontSize: scale(11), color: "#aaa", marginTop: verticalScale(2) },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: GOLD },
  scroll: {
    paddingHorizontal: scale(20),
    gap: scale(12),
    paddingBottom: verticalScale(4),
  },
  card: {
    width: scale(148),
    backgroundColor: "#fff",
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  rank: {
    position: "absolute",
    top: scale(8),
    left: scale(8),
    zIndex: 10,
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "#1a1a1a",
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: { fontSize: scale(10), fontWeight: "900", color: "#fff" },
  image: { width: "100%", height: verticalScale(148) },
  info: { padding: scale(10) },
  name: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(6),
    lineHeight: scale(17),
  },
  priceRow: { flexDirection: "row", alignItems: "baseline" },
  price: { fontSize: scale(15), fontWeight: "900", color: RED },
  currency: { fontSize: scale(11), fontWeight: "600", color: RED },
});
