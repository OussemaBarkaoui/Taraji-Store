import { StyleSheet } from "react-native";

import { moderateScale, responsiveFontSize, scale, verticalScale, vh, vw } from "@/shared/utils/responsive";

export const LoginScreenStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0d0802",
  },

  // ── Background (static) ──────────────────────────────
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

  // ── Content wrapper ──────────────────────────────────
  content: {
    flex: 1,
    paddingHorizontal: vw(6),
    paddingTop: vh(8),
    paddingBottom: vh(5),
  },

  // ── Logo ─────────────────────────────────────────────
  logoWrapper: {
    alignItems: "center",
    marginBottom: vh(3),
  },
  logoBadge: {
    width: vw(30),           // bigger — was ~scale(90)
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
    width: vw(16),           // bigger logo image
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

  // ── Heading ──────────────────────────────────────────
  welcomeTitle: {
    fontSize: responsiveFontSize(40),
    fontWeight: "800",
    color: "#f5ede0",
    lineHeight: responsiveFontSize(48),
    marginBottom: verticalScale(6),
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: responsiveFontSize(14),
    color: "rgba(245, 237, 224, 0.38)",
    marginBottom: verticalScale(20),
    letterSpacing: 0.2,
  },

  // ── Form card ────────────────────────────────────────
  formCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    padding: moderateScale(20),
    marginBottom: verticalScale(16),
  },
  fieldWrapper: {
    marginBottom: verticalScale(14),
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fieldLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.6)",
    letterSpacing: 2,
    marginBottom: verticalScale(7),
  },
  forgotText: {
    fontSize: responsiveFontSize(11),
    fontWeight: "600",
    color: "rgba(249, 180, 24, 0.7)",
    marginBottom: verticalScale(7),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: scale(14),
  },
  inputFocused: {
    borderColor: "rgba(249, 180, 24, 0.55)",
    backgroundColor: "rgba(249, 180, 24, 0.05)",
  },
  inputIcon: {
    marginRight: scale(10),
  },
  textInput: {
    flex: 1,
    fontSize: responsiveFontSize(14),
    color: "#f5ede0",
    paddingVertical: verticalScale(13),
    backgroundColor: "transparent",
  },
  eyeBtn: {
    padding: scale(6),
  },

  // ── CTA ──────────────────────────────────────────────
  ctaSection: {},
  loginBtn: {
    backgroundColor: "#f9b418",
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(15),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(18),
    overflow: "hidden",
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: scale(8) },
    shadowOpacity: 0.35,
    shadowRadius: scale(16),
    elevation: 10,
  },
  loginBtnSheen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  loginBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(14),
    fontWeight: "800",
    letterSpacing: 3,
    marginRight: scale(10),
  },
  loginBtnArrow: {
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    backgroundColor: "rgba(26, 10, 0, 0.18)",
    alignItems: "center",
    justifyContent: "center",
  },

  // ── Divider ──────────────────────────────────────────
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(14),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  orText: {
    marginHorizontal: scale(12),
    color: "rgba(255,255,255,0.25)",
    fontSize: responsiveFontSize(11),
    fontWeight: "500",
  },

  // ── Google ───────────────────────────────────────────
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    paddingVertical: verticalScale(13),
    marginBottom: verticalScale(24),
  },
  googleIconWrapper: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(10),
  },
  googleIcon: {
    width: moderateScale(16),
    height: moderateScale(16),
    resizeMode: "contain",
  },
  googleBtnText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: responsiveFontSize(14),
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  // ── Footer ───────────────────────────────────────────
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: responsiveFontSize(13),
    color: "rgba(255,255,255,0.3)",
  },
  footerLink: {
    fontSize: responsiveFontSize(13),
    color: "#f9b418",
    fontWeight: "700",
  },
});
