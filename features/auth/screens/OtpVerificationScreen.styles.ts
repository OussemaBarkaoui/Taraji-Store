import { StyleSheet } from "react-native";

import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vh,
  vw,
} from "@/shared/utils/responsive";

export const OtpVerificationScreenStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0d0802",
  },

  // ── Background ───────────────────────────────────────
  bgBase: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0d0802",
  },
  bgGlow1: {
    position: "absolute",
    top: -vh(10),
    right: -vw(15),
    width: vw(72),
    height: vw(72),
    borderRadius: vw(36),
    backgroundColor: "rgba(155, 25, 23, 0.18)",
  },
  bgGlow2: {
    position: "absolute",
    bottom: vh(10),
    left: -vw(20),
    width: vw(62),
    height: vw(62),
    borderRadius: vw(31),
    backgroundColor: "rgba(249, 180, 24, 0.08)",
  },
  bgGold: {
    position: "absolute",
    top: vh(24),
    left: -vw(25),
    width: vw(52),
    height: vw(52),
    borderRadius: vw(26),
    backgroundColor: "rgba(249, 180, 24, 0.05)",
  },
  decoLineTop: {
    position: "absolute",
    top: vh(7),
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(249, 180, 24, 0.12)",
  },
  decoLineMid: {
    position: "absolute",
    top: vh(7.5),
    left: vw(6),
    right: vw(6),
    height: 1,
    backgroundColor: "rgba(249, 180, 24, 0.06)",
  },

  // ── Content ──────────────────────────────────────────
  content: {
    flex: 1,
    paddingHorizontal: vw(6),
    paddingTop: vh(10),
    paddingBottom: vh(5),
  },

  // ── Logo badge (commented out by default) ────────────
  logoWrapper: {
    alignItems: "center",
    marginBottom: vh(3),
  },
  logoBadge: {
    width: vw(30),
    height: vw(30),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(12),
  },
  logoRingOuter: {
    position: "absolute",
    width: vw(30),
    height: vw(30),
    borderRadius: vw(15),
    borderWidth: 1.5,
    borderColor: "rgba(249, 180, 24, 0.35)",
  },
  logoRingInner: {
    position: "absolute",
    width: vw(25),
    height: vw(25),
    borderRadius: vw(12.5),
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.15)",
  },
  logoInner: {
    width: vw(24),
    height: vw(24),
    borderRadius: vw(12),
    backgroundColor: "rgba(249, 180, 24, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.2)",
  },
  logo: {
    width: vw(16),
    height: vw(16),
    resizeMode: "contain",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
  },
  brandLine: {
    width: scale(28),
    height: 1,
    backgroundColor: "rgba(249, 180, 24, 0.5)",
  },
  brandName: {
    fontSize: responsiveFontSize(13),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: 6,
  },
  brandTagline: {
    fontSize: responsiveFontSize(9),
    fontWeight: "500",
    color: "rgba(249, 180, 24, 0.45)",
    letterSpacing: 8,
    marginTop: verticalScale(2),
  },

  // ── Icon badge (active) ──────────────────────────────
  iconWrapper: {
    alignItems: "center",
    marginBottom: vh(3),
  },
  iconBadge: {
    width: vw(30),
    height: vw(30),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(14),
  },
  iconRingOuter: {
    position: "absolute",
    width: vw(30),
    height: vw(30),
    borderRadius: vw(15),
    borderWidth: 1.5,
    borderColor: "rgba(249, 180, 24, 0.35)",
  },
  iconRingInner: {
    position: "absolute",
    width: vw(25),
    height: vw(25),
    borderRadius: vw(12.5),
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.15)",
  },
  iconInner: {
    width: vw(24),
    height: vw(24),
    borderRadius: vw(12),
    backgroundColor: "rgba(249, 180, 24, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.2)",
  },
  // Progress dots — shows step 2 of 3 in the flow
  dotRow: {
    flexDirection: "row",
    gap: scale(6),
  },
  dot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: "rgba(249, 180, 24, 0.2)",
  },
  dotActive: {
    backgroundColor: "#f9b418",
    width: scale(18),
    borderRadius: scale(3),
  },

  // ── Heading ──────────────────────────────────────────
  title: {
    fontSize: responsiveFontSize(42),
    fontWeight: "800",
    color: "#f5ede0",
    lineHeight: responsiveFontSize(48),
    marginBottom: verticalScale(10),
    letterSpacing: -0.5,
  },
  helper: {
    fontSize: responsiveFontSize(14),
    color: "rgba(245, 237, 224, 0.62)",
    marginBottom: verticalScale(28),
    letterSpacing: 0.2,
    lineHeight: responsiveFontSize(22),
  },

  // ── OTP card ─────────────────────────────────────────
  otpCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    padding: moderateScale(20),
    marginBottom: verticalScale(20),
  },
  fieldLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.6)",
    letterSpacing: 2,
    marginBottom: verticalScale(14),
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  otpBox: {
    width: vw(12),
    height: vw(14),
    borderRadius: moderateScale(12),
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  otpBoxFilled: {
    backgroundColor: "rgba(249, 180, 24, 0.08)",
    borderColor: "rgba(249, 180, 24, 0.4)",
  },
  otpBoxActive: {
    borderColor: "rgba(249, 180, 24, 0.7)",
    backgroundColor: "rgba(249, 180, 24, 0.06)",
  },
  otpBoxError: {
    borderColor: "rgba(231, 76, 60, 0.5)",
    backgroundColor: "rgba(231, 76, 60, 0.06)",
  },
  otpErrorText: {
    fontSize: responsiveFontSize(11),
    color: "#e74c3c",
    textAlign: "center",
    marginTop: -verticalScale(8),
    marginBottom: verticalScale(14),
  },
  otpInput: {
    // No width/height — the parent otpBox centers the glyph. A full-size
    // Text here would top-align the digit inside the box.
    textAlign: "center",
    fontSize: responsiveFontSize(22),
    fontWeight: "800",
    color: "#f9b418",
    backgroundColor: "transparent",
  },
  otpHiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
  filledDot: {
    position: "absolute",
    bottom: verticalScale(6),
    width: scale(4),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: "rgba(249, 180, 24, 0.5)",
  },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  resendText: {
    fontSize: responsiveFontSize(13),
    color: "rgba(255,255,255,0.55)",
  },
  resendLink: {
    fontSize: responsiveFontSize(13),
    color: "#f9b418",
    fontWeight: "700",
  },

  // ── CTA ──────────────────────────────────────────────
  ctaSection: {},
  verifyBtn: {
    backgroundColor: "#f9b418",
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(14),
    overflow: "hidden",
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: scale(4) },
    shadowOpacity: 0.18,
    shadowRadius: scale(8),
    elevation: 4,
  },
  verifyBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(15),
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  verifyBtnArrow: {
    marginLeft: scale(8),
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    paddingVertical: verticalScale(14),
  },
  backBtnText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: responsiveFontSize(14),
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
