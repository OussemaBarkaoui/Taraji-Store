import { Platform, StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const eventBannerStyles = StyleSheet.create({
  wrap: {
    marginHorizontal: scale(16),
    marginTop: verticalScale(16),
    borderRadius: scale(20),
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
      },
      android: { elevation: 10 },
    }),
  },
  card: {
    padding: scale(16),
    minHeight: verticalScale(140),
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(10),
  },
  competitionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    backgroundColor: "rgba(249, 180, 24, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.3)",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(10),
  },
  competitionText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  multiplierPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(10),
  },
  multiplierText: {
    fontSize: scale(11),
    fontWeight: "900",
    color: "#9b1917",
    letterSpacing: 0.6,
  },

  title: {
    fontSize: scale(20),
    fontWeight: "900",
    color: "#f9b418",
    letterSpacing: 0.3,
  },
  matchupRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginTop: verticalScale(4),
  },
  vsText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.7)",
    letterSpacing: 1,
  },
  opponentText: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#ffdf9e",
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: verticalScale(14),
  },
  countdownWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
  },
  countdownIcon: {
    opacity: 0.85,
  },
  countdownLabel: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.7)",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  countdownValue: {
    fontSize: scale(16),
    fontWeight: "900",
    color: "#ffdf9e",
    letterSpacing: 0.3,
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
    borderRadius: scale(20),
  },
  ctaText: {
    fontSize: scale(12),
    fontWeight: "800",
    color: "#9b1917",
    letterSpacing: 0.3,
  },
});
