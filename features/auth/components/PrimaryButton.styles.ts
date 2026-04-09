import { moderateScale, scale } from "@/shared/utils/responsive";
import { StyleSheet } from "react-native";

export const PrimaryButtonStyles = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: "#111",
    paddingVertical: scale(16),
    borderRadius: moderateScale(12),
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  label: {
    color: "#fff",
    fontSize: scale(18),
    fontWeight: "600",
    letterSpacing: 1,
  },
});