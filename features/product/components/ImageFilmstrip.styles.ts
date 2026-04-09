import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const GOLD = "#f9b418";
const RED = "#C8102E";

export const imageFilmstripStyles = StyleSheet.create({
  filmstrip: {
    marginBottom: verticalScale(20),
  },
  filmstripContent: {
    paddingHorizontal: scale(20),
    gap: scale(10),
    alignItems: "center",
  },
  thumbFrame: {
    borderRadius: scale(16),
    overflow: "hidden",
    width: scale(72),
    height: scale(72),
    backgroundColor: "#f0f0f0",
  },
  thumbFrameActive: {
    borderWidth: 2.5,
    borderColor: GOLD,
    shadowColor: RED,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  thumbFrameInactive: {
    borderWidth: 1.5,
    borderColor: "#e8e8e8",
  },
  thumbImage: {
    width: "100%",
    height: "100%",
  },
  thumbDimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
  thumbActiveTick: {
    position: "absolute",
    bottom: scale(5),
    right: scale(5),
    backgroundColor: GOLD,
    borderRadius: scale(9),
    width: scale(18),
    height: scale(18),
    alignItems: "center",
    justifyContent: "center",
  },
  thumbTickIcon: {
    color: RED,
    fontSize: scale(10),
    fontWeight: "900",
  },
});
