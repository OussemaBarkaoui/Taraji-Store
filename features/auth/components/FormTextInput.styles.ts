import { scale } from "@/shared/utils/responsive";
import { StyleSheet } from "react-native";

export const FormTextInputStyles = StyleSheet.create({
  input: {
    backgroundColor: "#ededed",
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 16,
    fontSize: scale(16),
  },
});