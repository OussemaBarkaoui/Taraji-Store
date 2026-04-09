import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { PROMO_CARD_GAP, PROMO_CARD_WIDTH } from "@/shared/constants/Dimensions";
import { BLACK, DARK_RED, GOLD } from "@/shared/constants/Colors";

export const promoStripStyles = StyleSheet.create({
  scroll: {
    paddingHorizontal: scale(20),
    gap: PROMO_CARD_GAP,
    paddingBottom: verticalScale(4),
  },
  card: {
    width: PROMO_CARD_WIDTH,
    backgroundColor: GOLD,
    borderRadius: scale(20),
    padding: scale(20),
    justifyContent: "space-between",
    minHeight: verticalScale(175),
    elevation: 4,
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  iconWrap: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: "rgba(0,0,0,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(8),
  },
  emoji: { fontSize: scale(30) },
  label: {
    fontSize: scale(17),
    fontWeight: "900",
    color: DARK_RED,
    letterSpacing: 0.3,
    lineHeight: scale(22),
    flex: 1,
    textTransform: "uppercase",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: BLACK,
    borderRadius: scale(10),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(12),
  },
  btnText: {
    fontSize: scale(12),
    fontWeight: "900",
    color: GOLD,
    letterSpacing: 0.8,
  },
  btnArrow: { fontSize: scale(14), color: GOLD, fontWeight: "900" },
});
