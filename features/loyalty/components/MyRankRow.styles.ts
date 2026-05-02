import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const myRankRowStyles = StyleSheet.create({
  wrap: {
    backgroundColor: "#0b0b0b",
    borderLeftWidth: 4,
    borderLeftColor: "#FBBF24",
    borderRadius: scale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    marginTop: verticalScale(10),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
  },
  text: {
    color: "#fff",
    fontSize: scale(13),
    fontWeight: "700",
    flex: 1,
  },
  pts: {
    color: "#FBBF24",
    fontSize: scale(13),
    fontWeight: "900",
  },
  unranked: {
    color: "rgba(255,255,255,0.65)",
    fontSize: scale(12),
    fontWeight: "600",
    flex: 1,
  },
});
