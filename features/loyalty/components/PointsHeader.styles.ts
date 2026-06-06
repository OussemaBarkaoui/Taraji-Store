import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

const GOLD = "#FBBF24";

export const pointsHeaderStyles = StyleSheet.create({
  wrap: {
    marginHorizontal: scale(20),
    // No marginTop — OrderScreen's scroll paddingTop owns the gap from
    // the OrderHeader, so the spacing isn't duplicated.
    marginTop: 0,
    // Fallback for the loading skeleton, which renders <wrap> as a plain View
    // (no gradient). The LinearGradient paints over this when data is ready.
    backgroundColor: "#0b0b0b",
    borderRadius: scale(22),
    paddingVertical: verticalScale(20),
    paddingHorizontal: scale(20),
    borderWidth: 1,
    borderColor: "rgba(251,191,36,0.22)",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
  },
  label: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "rgba(255,255,255,0.75)",
    letterSpacing: 1.5,
  },
  seasonName: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 0.5,
    marginTop: verticalScale(3),
  },
  infoBtn: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(251,191,36,0.12)",
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: verticalScale(10),
  },
  balance: {
    fontFamily: "BebasNeue",
    fontSize: scale(54),
    color: GOLD,
    lineHeight: scale(56),
    letterSpacing: 1,
  },
  pts: {
    fontSize: scale(13),
    fontWeight: "800",
    color: GOLD,
    letterSpacing: 1.5,
    marginLeft: scale(8),
    marginBottom: verticalScale(8),
  },
  subtitle: {
    fontSize: scale(10.5),
    fontWeight: "800",
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 1.4,
    marginTop: verticalScale(4),
  },

  // ── Stat tiles (balance + lifetime) ──
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(16),
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: scale(14),
    paddingVertical: verticalScale(12),
  },
  statTile: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    alignSelf: "stretch",
    backgroundColor: "rgba(255,255,255,0.12)",
    marginVertical: verticalScale(2),
  },
  statValue: {
    fontSize: scale(17),
    fontWeight: "900",
    color: "#fff",
  },
  statLabel: {
    fontSize: scale(9),
    fontWeight: "800",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 1.2,
    marginTop: verticalScale(3),
  },

  // ── Season countdown / progress ──
  seasonRow: {
    marginTop: verticalScale(16),
  },
  seasonRowTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  seasonLabelGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
  },
  seasonLabel: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 0.4,
  },
  countdownPill: {
    backgroundColor: "rgba(251,191,36,0.18)",
    borderColor: "rgba(251,191,36,0.45)",
    borderWidth: 1,
    paddingHorizontal: scale(9),
    paddingVertical: verticalScale(3),
    borderRadius: scale(8),
  },
  countdownText: {
    fontSize: scale(10),
    fontWeight: "800",
    color: GOLD,
    letterSpacing: 0.8,
  },
  track: {
    height: verticalScale(7),
    borderRadius: scale(4),
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: scale(4),
    backgroundColor: GOLD,
  },

  // ── Season prize banner ──
  prizeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    marginTop: verticalScale(16),
    paddingTop: verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: "rgba(251,191,36,0.18)",
  },
  prizeIcon: {
    fontSize: scale(26),
  },
  prizeTitle: {
    fontSize: scale(12),
    fontWeight: "800",
    color: GOLD,
    letterSpacing: 0.6,
  },
  prizeText: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.7)",
    marginTop: verticalScale(2),
    lineHeight: scale(15),
  },

  // Redeem call-to-action (gold pill)
  redeemCta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    marginTop: verticalScale(16),
    paddingVertical: verticalScale(11),
    borderRadius: scale(12),
    backgroundColor: GOLD,
  },
  redeemCtaText: {
    fontSize: scale(13),
    fontWeight: "900",
    color: "#0b0b0b",
    letterSpacing: 0.3,
  },

  // ── Loading skeleton ──
  skelBar: {
    height: verticalScale(40),
    width: scale(160),
    borderRadius: scale(8),
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: verticalScale(6),
  },
  skelSub: {
    height: verticalScale(11),
    width: scale(140),
    borderRadius: scale(6),
    backgroundColor: "rgba(255,255,255,0.08)",
    marginTop: verticalScale(12),
  },
});
