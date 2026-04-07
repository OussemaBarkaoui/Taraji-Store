import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { useOtpAnimations } from "@/features/auth/hooks/useOtpAnimations";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vh,
  vw,
} from "@/shared/utils/responsive";

const OTP_LENGTH = 6;

export default function OtpVerificationScreen() {
  const router = useRouter();
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const code = digits.join("");

  const {
    iconAnimStyle,
    headingAnimStyle,
    otpAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useOtpAnimations();

  useEffect(() => {
    // Small delay so entrance animation plays before keyboard pops
    const t = setTimeout(() => inputsRef.current[0]?.focus(), 700);
    return () => clearTimeout(t);
  }, []);

  const handleVerify = (candidate = code) => {
    if (candidate.length < OTP_LENGTH) {
      Alert.alert(
        "Invalid code",
        "Enter the 6-digit code we sent to your email.",
      );
      return;
    }
    router.push("/changePassword");
  };

  const handleDigitChange = (value: string, index: number) => {
    const sanitized = value.replace(/[^0-9]/g, "");
    const nextDigits = [...digits];
    nextDigits[index] = sanitized ? sanitized[sanitized.length - 1] : "";
    setDigits(nextDigits);

    if (sanitized && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
    if (index === OTP_LENGTH - 1 && sanitized) {
      handleVerify(nextDigits.join(""));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    Alert.alert("Code sent", "We just sent you another verification code.");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>
        {/* ── Background ── */}
        <View style={styles.bgBase} />
        <View style={styles.bgGlow1} />
        <View style={styles.bgGlow2} />
        <View style={styles.bgGold} />
        <View style={styles.decoLineTop} />
        <View style={styles.decoLineMid} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>
          <Animated.View style={[styles.logoWrapper, iconAnimStyle]}>
            <View style={styles.logoBadge}>
              <View style={styles.logoRingOuter} />
              <View style={styles.logoRingInner} />
              <View style={styles.logoInner}>
                <Image
                  source={require("@/assets/tarajistore.png")}
                  style={styles.logo}
                />
              </View>
            </View>
            <View style={styles.brandRow}>
              <View style={styles.brandLine} />
              <Text style={styles.brandName}>TARAJI</Text>
              <View style={styles.brandLine} />
            </View>
            <Text style={styles.brandTagline}>STORE</Text>
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>Check Your{"\n"}Inbox</Text>
            <Text style={styles.helper}>
              Enter the 6-digit code we sent to your email address.
            </Text>
          </Animated.View>

          {/* OTP inputs */}
          <Animated.View style={[styles.otpCard, otpAnimStyle]}>
            <Text style={styles.fieldLabel}>VERIFICATION CODE</Text>
            <View style={styles.otpRow}>
              {digits.map((digit, index) => (
                <View
                  key={index}
                  style={[
                    styles.otpBox,
                    digit ? styles.otpBoxFilled : null,
                    index === digits.findIndex((d) => d === "")
                      ? styles.otpBoxActive
                      : null,
                  ]}
                >
                  <TextInput
                    ref={(ref) => {
                      inputsRef.current[index] = ref;
                    }}
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(value) => handleDigitChange(value, index)}
                    onKeyPress={({ nativeEvent }) =>
                      handleKeyPress(nativeEvent.key, index)
                    }
                    returnKeyType="next"
                    caretHidden
                    selectionColor="#f9b418"
                  />
                  {/* Gold dot under each filled digit */}
                  {digit ? <View style={styles.filledDot} /> : null}
                </View>
              ))}
            </View>

            {/* Resend */}
            <TouchableOpacity onPress={handleResend} style={styles.resendRow}>
              <Text style={styles.resendText}>Didn't receive it? </Text>
              <Text style={styles.resendLink}>Resend code</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>
            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.verifyBtn}
              onPress={() => handleVerify()}
            >
              <View style={styles.verifyBtnSheen} />
              <Text style={styles.verifyBtnText}>VERIFY CODE</Text>
              <View style={styles.verifyBtnArrow}>
                <Ionicons
                  name="checkmark"
                  size={moderateScale(16)}
                  color="#1a0a00"
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.push("/forgotPassword")}
            >
              <Ionicons
                name="arrow-back-outline"
                size={moderateScale(16)}
                color="rgba(255,255,255,0.5)"
                style={{ marginRight: scale(8) }}
              />
              <Text style={styles.backBtnText}>Back</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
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
    color: "rgba(245, 237, 224, 0.38)",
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
  otpInput: {
    width: "100%",
    height: "100%",
    textAlign: "center",
    fontSize: responsiveFontSize(22),
    fontWeight: "800",
    color: "#f9b418",
    backgroundColor: "transparent",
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
    color: "rgba(255,255,255,0.3)",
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
    shadowOffset: { width: 0, height: scale(8) },
    shadowOpacity: 0.35,
    shadowRadius: scale(16),
    elevation: 10,
  },
  verifyBtnSheen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  verifyBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(14),
    fontWeight: "800",
    letterSpacing: 3,
    marginRight: scale(10),
  },
  verifyBtnArrow: {
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    backgroundColor: "rgba(26, 10, 0, 0.18)",
    alignItems: "center",
    justifyContent: "center",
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
