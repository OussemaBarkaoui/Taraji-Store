import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const periodSelectorStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    gap: scale(8),
    marginBottom: verticalScale(12),
  },
  pill: {
    flex: 1,
    paddingVertical: verticalScale(8),
    borderRadius: scale(20),
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.12)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  pillActive: {
    backgroundColor: "#FBBF24",
    borderColor: "#FBBF24",
  },
  pillText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#888",
    letterSpacing: 0.5,
  },
  pillTextActive: {
    color: "#0b0b0b",
  },
});
