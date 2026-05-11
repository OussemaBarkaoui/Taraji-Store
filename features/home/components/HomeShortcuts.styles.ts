import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const homeShortcutsStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: scale(16),
    marginTop: verticalScale(16),
    gap: scale(12),
  },
  cardWrap: {
    flex: 1,
    height: verticalScale(170),
  },
  card: {
    flex: 1,
    borderRadius: scale(20),
    padding: scale(16),
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 14,
      },
      android: { elevation: 8 },
    }),
  },
  /* Applied to <ImageBackground>'s inner Image so the photo follows the rounded corners. */
  cardImage: {
    borderRadius: scale(20),
  },
  /* Black gradient sitting between the background photo and the foreground text. */
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: scale(20),
  },
  iconBubble: {
    width: scale(42),
    height: scale(42),
    borderRadius: scale(21),
    backgroundColor: "rgba(255,255,255,0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: scale(9),
    fontWeight: "800",
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 1.2,
  },
  title: {
    fontSize: scale(15),
    fontWeight: "800",
    color: "#fff",
    marginTop: verticalScale(4),
    lineHeight: scale(19),
    /* Reserve 2 lines so both cards' eyebrow/subtitle line up even when one
       title fits on a single line and the other wraps. */
    minHeight: scale(19) * 2,
  },
  subtitle: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.7)",
    marginTop: verticalScale(3),
  },
});
