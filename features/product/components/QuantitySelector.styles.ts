import { StyleSheet } from "react-native";
import { scale } from "@/shared/utils/responsive";

const GOLD = "#f9b418";

export const quantitySelectorStyles = StyleSheet.create({
  qtyWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: scale(14),
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#ebebeb",
  },
  qtyBtn: {
    width: scale(38),
    height: scale(38),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  qtyBtnDisabled: {
    opacity: 0.35,
  },
  qtyBtnText: {
    fontSize: scale(20),
    fontWeight: "700",
    color: GOLD,
    lineHeight: scale(22),
  },
  qtyDisplay: {
    width: scale(38),
    height: scale(38),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  qtyValue: {
    fontSize: scale(15),
    fontWeight: "800",
    color: "#111",
  },
});
