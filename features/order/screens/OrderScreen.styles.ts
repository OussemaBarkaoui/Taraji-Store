import { StyleSheet } from "react-native";
import { verticalScale } from "@/shared/utils/responsive";
import { COLORS } from "@/features/order/data/OrderConstants";

export const orderScreenStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.BG },
  // Tabs sit between the header and the scrolling content, always visible.
  tabsWrap: { paddingTop: verticalScale(18) },
  // Content cards own their own spacing; small gap below the pinned tabs.
  scroll: { paddingTop: verticalScale(4) },
});
