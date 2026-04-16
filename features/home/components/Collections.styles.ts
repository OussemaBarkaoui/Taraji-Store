import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { DARK_RED, GOLD } from "@/shared/constants/Colors";
import { SCREEN_WIDTH } from "@/shared/constants/Dimensions";

const CARD_WIDTH = SCREEN_WIDTH * 0.7;
const CARD_HEIGHT = verticalScale(220);

export const collectionsStyles = StyleSheet.create({
  section: { marginTop: verticalScale(28) },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(14),
  },
  title: { fontSize: scale(18), fontWeight: "700", color: "#1a1a1a" },
  subtitle: { fontSize: scale(11), color: "#aaa", marginTop: verticalScale(2) },
  seeAll: { fontSize: scale(13), fontWeight: "600", color: GOLD },
  scroll: {
    paddingHorizontal: scale(20),
    gap: scale(14),
    paddingBottom: verticalScale(8),
  },

  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: scale(22),
    overflow: "hidden",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  cardImagePlaceholder: {
    width: "100%",
    height: "100%",
    position: "absolute",
    backgroundColor: "#2a2a2a",
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  cardGradientStrip: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: CARD_HEIGHT * 0.55,
    backgroundColor: "transparent",
  },
  cardGradientLayer1: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  cardContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: scale(18),
  },
  cardBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(249,180,24,0.15)",
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    gap: scale(5),
    marginBottom: verticalScale(10),
  },
  cardBadgeText: {
    fontSize: scale(10),
    fontWeight: "700",
    color: GOLD,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: scale(20),
    fontWeight: "800",
    color: "#fff",
    lineHeight: scale(26),
    marginBottom: verticalScale(4),
  },
  cardCtaSpacer: { height: verticalScale(12) },
  cardCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: GOLD,
    borderRadius: scale(10),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
    gap: scale(6),
  },
  cardCtaText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: DARK_RED,
  },
});
