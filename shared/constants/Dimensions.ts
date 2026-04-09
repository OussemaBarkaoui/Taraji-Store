import { Dimensions } from "react-native";
import { scale } from "../utils/responsive";

export const { width: SCREEN_WIDTH } = Dimensions.get("window");
export const BANNER_WIDTH = SCREEN_WIDTH - scale(40);
export const PROMO_CARD_WIDTH = SCREEN_WIDTH * 0.62;
export const PROMO_CARD_GAP = scale(12);