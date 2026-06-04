import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const GOLD = "#f9b418";
const RED = "#C8102E";

export const sizeSelectorStyles = StyleSheet.create({
  sectionLabel: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "#aaa",
    marginBottom: verticalScale(5),
    textTransform: "uppercase",
    letterSpacing: 1.4,
  },
  sizeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(8),
  },
  sizeChip: {
    borderWidth: 1.5,
    borderColor: "#e0e0e0",
    borderRadius: scale(10),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
    backgroundColor: "#fafafa",
  },
  sizeChipActive: {
    borderColor: GOLD,
    backgroundColor: "#fff8e1",
  },
  sizeText: {
    fontSize: scale(14),
    color: "#333",
    fontWeight: "600",
  },
  sizeTextActive: {
    color: RED,
    fontWeight: "800",
  },
  sizeChipDisabled: {
    opacity: 0.3,
  },
  sizeTextDisabled: {
    textDecorationLine: "line-through",
  },
});
