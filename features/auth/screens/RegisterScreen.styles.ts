import { StyleSheet } from "react-native";

import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vh,
  vw,
} from "@/shared/utils/responsive";

export const RegisterScreenStyles = StyleSheet.create({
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
    top: vh(40),
    right: -vw(10),
    width: vw(40),
    height: vw(40),
    borderRadius: vw(20),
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

  // ── Top section ──────────────────────────────────────
  topSection: {
    flex: 1,
    paddingHorizontal: vw(6),
    paddingTop: vh(7),
    // Reserve space for pinned CTA
    paddingBottom: vh(30),
  },

  // ── Collapse containers ───────────────────────────────
  // height animates 0↔full, overflow hidden clips content cleanly
  collapseContainer: {
    overflow: "hidden",
  },
  logoInnerWrapper: {
    alignItems: "center",
    paddingBottom: vh(1.5),
    height: vh(16),
  },

  // ── Logo ─────────────────────────────────────────────
  logoBadge: {
    width: vw(28),
    height: vw(28),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(8),
  },
  logoRingOuter: {
    position: "absolute",
    width: vw(28),
    height: vw(28),
    borderRadius: vw(14),
    borderWidth: 1.5,
    borderColor: "rgba(249, 180, 24, 0.35)",
  },
  logoRingInner: {
    position: "absolute",
    width: vw(23),
    height: vw(23),
    borderRadius: vw(11.5),
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.15)",
  },
  logoInner: {
    width: vw(22),
    height: vw(22),
    borderRadius: vw(11),
    backgroundColor: "rgba(249, 180, 24, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(249, 180, 24, 0.2)",
  },
  logo: {
    width: vw(14),
    height: vw(14),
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
    fontSize: responsiveFontSize(12),
    fontWeight: "800",
    color: "#f9b418",
    letterSpacing: 6,
  },
  brandTagline: {
    fontSize: responsiveFontSize(8),
    fontWeight: "500",
    color: "rgba(249, 180, 24, 0.45)",
    letterSpacing: 8,
    marginTop: verticalScale(2),
  },

  // ── Heading ──────────────────────────────────────────
  welcomeTitle: {
    fontSize: responsiveFontSize(36),
    fontWeight: "800",
    color: "#f5ede0",
    lineHeight: responsiveFontSize(42),
    marginBottom: verticalScale(3),
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: responsiveFontSize(13),
    color: "rgba(245, 237, 224, 0.38)",
    letterSpacing: 0.2,
    marginBottom: vh(1),
  },

  // ── Form card ────────────────────────────────────────
  formCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    padding: moderateScale(14),
  },
  row: {
    flexDirection: "row",
  },
  fieldWrapper: {
    marginBottom: verticalScale(10),
  },
  fieldLabel: {
    fontSize: responsiveFontSize(9),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.6)",
    letterSpacing: 2,
    marginBottom: verticalScale(4),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: scale(10),
  },
  inputFocused: {
    borderColor: "rgba(249, 180, 24, 0.55)",
    backgroundColor: "rgba(249, 180, 24, 0.05)",
  },
  inputIcon: {
    marginRight: scale(7),
  },
  textInput: {
    flex: 1,
    fontSize: responsiveFontSize(13),
    color: "#f5ede0",
    paddingVertical: verticalScale(10),
    backgroundColor: "transparent",
  },
  eyeBtn: {
    padding: scale(5),
  },

  // ── CTA — pinned absolutely to bottom ────────────────
  ctaSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: vw(6),
    paddingBottom: verticalScale(24),
    paddingTop: verticalScale(10),
    backgroundColor: "#0d0802",
    borderTopWidth: 1,
    borderTopColor: "rgba(249, 180, 24, 0.07)",
  },
  signUpBtn: {
    backgroundColor: "#f9b418",
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(14),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(12),
    overflow: "hidden",
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: scale(6) },
    shadowOpacity: 0.35,
    shadowRadius: scale(14),
    elevation: 10,
  },
  signUpBtnSheen: {
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  signUpBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(13),
    fontWeight: "800",
    letterSpacing: 3,
    marginRight: scale(10),
  },
  signUpBtnArrow: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: "rgba(26, 10, 0, 0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  orText: {
    marginHorizontal: scale(12),
    color: "rgba(255,255,255,0.25)",
    fontSize: responsiveFontSize(10),
    fontWeight: "500",
  },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    paddingVertical: verticalScale(11),
    marginBottom: verticalScale(12),
  },
  googleIconWrapper: {
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(11),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(10),
  },
  googleIcon: {
    width: moderateScale(14),
    height: moderateScale(14),
    resizeMode: "contain",
  },
  googleBtnText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: responsiveFontSize(13),
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: responsiveFontSize(12),
    color: "rgba(255,255,255,0.3)",
  },
  footerLink: {
    fontSize: responsiveFontSize(12),
    color: "#f9b418",
    fontWeight: "700",
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(4),
  },
  inputMatch: {
    borderColor: "rgba(46, 204, 113, 0.5)",
    backgroundColor: "rgba(46, 204, 113, 0.04)",
  },
  inputMismatch: {
    borderColor: "rgba(231, 76, 60, 0.4)",
    backgroundColor: "rgba(231, 76, 60, 0.04)",
  },
  strengthRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(6),
    gap: scale(10),
  },
  strengthBars: {
    flex: 1,
    flexDirection: "row",
    gap: scale(4),
  },
  strengthBar: {
    flex: 1,
    height: verticalScale(3),
    borderRadius: 2,
  },
  strengthLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
