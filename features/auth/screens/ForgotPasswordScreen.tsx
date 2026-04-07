import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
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

import { useForgotPasswordAnimations } from "@/features/auth/hooks/useForgotPasswordAnimations";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vh,
  vw,
} from "@/shared/utils/responsive";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [emailFocused, setEmailFocused] = useState(false);

  const {
    iconAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useForgotPasswordAnimations();

  const handleReset = () => {
    if (!email) {
      Alert.alert("Missing email", "Please enter the email tied to your account.");
      return;
    }
    Alert.alert("Check your inbox", "We sent you reset instructions.");
    router.push("/otpVerification");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>

        <View style={styles.bgBase} />
        <View style={styles.bgGlow1} />
        <View style={styles.bgGlow2} />
        <View style={styles.bgGold} />
        <View style={styles.decoLineTop} />
        <View style={styles.decoLineMid} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>

          {/* Icon badge */}
          <Animated.View style={[styles.iconWrapper, iconAnimStyle]}>
            <View style={styles.iconBadge}>
              <View style={styles.iconRingOuter} />
              <View style={styles.iconRingInner} />
              <View style={styles.iconInner}>
                <Image source={require("@/assets/tarajistore.png")} style={styles.logo} />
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
            <Text style={styles.title}>Forgot{"\n"}Password?</Text>
            <Text style={styles.helper}>
              No worries — enter your email and we'll send you reset instructions.
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
              <View style={[styles.inputContainer, emailFocused && styles.inputFocused]}>
                <Ionicons
                  name="mail-outline"
                  size={moderateScale(18)}
                  color={emailFocused ? "#f9b418" : "#555"}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="you@example.com"
                  placeholderTextColor="#444"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                />
              </View>
            </View>
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            {/* Send button */}
            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.sendBtn}
              onPress={handleReset}
            >
              <View style={styles.sendBtnSheen} />
              <Text style={styles.sendBtnText}>SEND RESET LINK</Text>
              <View style={styles.sendBtnArrow}>
                <Ionicons name="arrow-forward" size={moderateScale(16)} color="#1a0a00" />
              </View>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.orText}>remembered it?</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Back to login */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.push("/LoginScreen")}
            >
              <Ionicons name="arrow-back-outline" size={moderateScale(16)} color="rgba(255,255,255,0.5)" style={{ marginRight: scale(8) }} />
              <Text style={styles.backBtnText}>Back to Sign In</Text>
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

  // ── Icon badge ───────────────────────────────────────
  iconWrapper: {
    alignItems: "center",
    marginBottom: vh(4),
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
    marginBottom: verticalScale(32),
    letterSpacing: 0.2,
    lineHeight: responsiveFontSize(22),
  },

  // ── Form card ────────────────────────────────────────
  formCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    padding: moderateScale(20),
    marginBottom: verticalScale(20),
  },
  fieldWrapper: {
    marginBottom: 0,
  },
  fieldLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: "700",
    color: "rgba(249, 180, 24, 0.6)",
    letterSpacing: 2,
    marginBottom: verticalScale(8),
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

  // ── CTA ──────────────────────────────────────────────
  ctaSection: {},
  sendBtn: {
    backgroundColor: "#f9b418",
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(20),
    overflow: "hidden",
    shadowColor: "#f9b418",
    shadowOffset: { width: 0, height: scale(8) },
    shadowOpacity: 0.35,
    shadowRadius: scale(16),
    elevation: 10,
  },
  sendBtnSheen: {
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  sendBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(14),
    fontWeight: "800",
    letterSpacing: 3,
    marginRight: scale(10),
  },
  sendBtnArrow: {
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
    marginBottom: verticalScale(16),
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

  // ── Back button ──────────────────────────────────────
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
  logo: {
    width: vw(16),         
    height: vw(16),
    resizeMode: "contain",
  },
});