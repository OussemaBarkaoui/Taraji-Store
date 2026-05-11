import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const categoryRailStyles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(20),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(10),
  },
  title: {
    fontSize: scale(17),
    fontWeight: "800",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: scale(12),
    color: "#888",
    marginTop: verticalScale(2),
  },

  row: {
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(4),
    gap: scale(12),
  },
  cardWrap: {
    width: scale(140),
    height: verticalScale(160),
  },
  card: {
    flex: 1,
    borderRadius: scale(18),
    padding: scale(14),
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 5,
  },
  iconBubble: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardCount: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "rgba(255,255,255,0.75)",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  cardName: {
    fontSize: scale(15),
    fontWeight: "800",
    color: "#fff",
    marginTop: verticalScale(4),
    lineHeight: scale(19),
  },
});
