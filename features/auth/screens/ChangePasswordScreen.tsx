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

import { useChangePasswordAnimations } from "@/features/auth/hooks/useChangePasswordAnimations";
import {
  moderateScale,
  responsiveFontSize,
  scale,
  verticalScale,
  vh,
  vw,
} from "@/shared/utils/responsive";

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [newPassword, setNewPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newVisible, setNewVisible]           = useState(false);
  const [confirmVisible, setConfirmVisible]   = useState(false);
  const [newFocused, setNewFocused]           = useState(false);
  const [confirmFocused, setConfirmFocused]   = useState(false);

  // Password strength
  const getStrength = (p: string) => {
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };
  const strength = getStrength(newPassword);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#e74c3c", "#f39c12", "#3498db", "#2ecc71"][strength];

  const {
    iconAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useChangePasswordAnimations();

  const handleUpdate = () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert("Hold on", "Please fill in both password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert("Mismatch", "Passwords do not match.");
      return;
    }
    Alert.alert("Success", "Your password has been updated.");
    router.push("/LoginScreen");
	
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

          {/* Icon badge */}
          <Animated.View style={[styles.iconWrapper, iconAnimStyle]}>
            <View style={styles.iconBadge}>
              <View style={styles.iconRingOuter} />
              <View style={styles.iconRingInner} />
              <View style={styles.iconInner}>
                <Image source={require("@/assets/tarajistore.png")} style={styles.logo} />
              </View>
            </View>
            
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>New{"\n"}Password</Text>
            <Text style={styles.helper}>
              Make it strong and different from previous ones.
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* New password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>NEW PASSWORD</Text>
              <View style={[styles.inputContainer, newFocused && styles.inputFocused]}>
                <Ionicons
                  name="lock-closed-outline"
                  size={moderateScale(18)}
                  color={newFocused ? "#f9b418" : "#555"}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#444"
                  secureTextEntry={!newVisible}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  onFocus={() => setNewFocused(true)}
                  onBlur={() => setNewFocused(false)}
                />
                <TouchableOpacity
                  onPress={() => setNewVisible(p => !p)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={newVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>

              {/* Strength meter */}
              {newPassword.length > 0 && (
                <View style={styles.strengthRow}>
                  <View style={styles.strengthBars}>
                    {[1, 2, 3, 4].map((i) => (
                      <View
                        key={i}
                        style={[
                          styles.strengthBar,
                          { backgroundColor: i <= strength ? strengthColor : "rgba(255,255,255,0.08)" },
                        ]}
                      />
                    ))}
                  </View>
                  <Text style={[styles.strengthLabel, { color: strengthColor }]}>
                    {strengthLabel}
                  </Text>
                </View>
              )}
            </View>

            {/* Confirm password */}
            <View style={[styles.fieldWrapper, { marginBottom: 0 }]}>
              <View style={styles.labelRow}>
                <Text style={styles.fieldLabel}>CONFIRM PASSWORD</Text>
                {confirmPassword.length > 0 && (
                  <Ionicons
                    name={newPassword === confirmPassword ? "checkmark-circle" : "close-circle"}
                    size={moderateScale(16)}
                    color={newPassword === confirmPassword ? "#2ecc71" : "#e74c3c"}
                  />
                )}
              </View>
              <View style={[
                styles.inputContainer,
                confirmFocused && styles.inputFocused,
                confirmPassword.length > 0 && newPassword === confirmPassword && styles.inputMatch,
                confirmPassword.length > 0 && newPassword !== confirmPassword && styles.inputMismatch,
              ]}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={moderateScale(18)}
                  color={confirmFocused ? "#f9b418" : "#555"}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#444"
                  secureTextEntry={!confirmVisible}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onFocus={() => setConfirmFocused(true)}
                  onBlur={() => setConfirmFocused(false)}
                />
                <TouchableOpacity
                  onPress={() => setConfirmVisible(p => !p)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={confirmVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>
            </View>

          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.updateBtn}
              onPress={handleUpdate}
            >
              <View style={styles.updateBtnSheen} />
              <Text style={styles.updateBtnText}>UPDATE PASSWORD</Text>
              <View style={styles.updateBtnArrow}>
                <Ionicons name="checkmark" size={moderateScale(16)} color="#1a0a00" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.push("/otpVerification")}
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

  // ── Icon badge ───────────────────────────────────────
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
    marginBottom: verticalScale(16),
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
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
  inputMatch: {
    borderColor: "rgba(46, 204, 113, 0.5)",
    backgroundColor: "rgba(46, 204, 113, 0.04)",
  },
  inputMismatch: {
    borderColor: "rgba(231, 76, 60, 0.4)",
    backgroundColor: "rgba(231, 76, 60, 0.04)",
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

  // ── Strength meter ───────────────────────────────────
  strengthRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(8),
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
    fontSize: responsiveFontSize(11),
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // ── CTA ──────────────────────────────────────────────
  ctaSection: {},
  updateBtn: {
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
  updateBtnSheen: {
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  updateBtnText: {
    color: "#1a0a00",
    fontSize: responsiveFontSize(14),
    fontWeight: "800",
    letterSpacing: 3,
    marginRight: scale(10),
  },
  updateBtnArrow: {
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
  logo: {
    width: vw(16),         
    height: vw(16),
    resizeMode: "contain",
  },
});