import { StyleSheet } from "react-native";
import { verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const orderScreenStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.BG },
  scroll: { paddingTop: verticalScale(14) },
});
