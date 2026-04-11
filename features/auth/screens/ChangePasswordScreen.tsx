import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { useChangePasswordAnimations } from "@/features/auth/hooks/useChangePasswordAnimations";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";

import { ChangePasswordScreenStyles as styles } from "./ChangePasswordScreen.styles";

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
    router.push("/auth/login");
	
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
              onPress={() => router.push("/auth/otpVerification")}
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