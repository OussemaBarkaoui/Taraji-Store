import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const colorPickerStyles = StyleSheet.create({
  colorSection: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(16),
  },
  sectionLabel: {
    fontSize: scale(11),
    fontWeight: "800",
    color: "#aaa",
    marginBottom: verticalScale(8),
    textTransform: "uppercase",
    letterSpacing: 1.4,
  },
  colorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: scale(12),
  },
  colorSwatch: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  colorSwatchActive: {},
  colorSwatchWhite: {
    borderWidth: 1.5,
    borderColor: "#ddd",
  },
  colorSwatchDisabled: {
    opacity: 0.3,
  },
  // Diagonal line through a sold-out swatch for extra clarity.
  colorSwatchStrike: {
    position: "absolute",
    width: scale(44),
    height: 1.5,
    backgroundColor: "#777",
    transform: [{ rotate: "-45deg" }],
  },
  colorLabel: {
    marginTop: verticalScale(6),
    fontSize: scale(12),
    fontWeight: "600",
    color: "#666",
  },
});
