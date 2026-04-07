import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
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

import { useRegisterAnimations } from "@/features/auth/hooks/useRegisterAnimations";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";
import { RegisterScreenStyles as styles } from "./RegisterScreen.styles";

type Field = "firstName" | "lastName" | "phone" | "email" | "password" | "confirmPassword";

export default function RegisterScreen() {
  const router = useRouter();

  const [firstName, setFirstName]             = useState("");
  const [lastName, setLastName]               = useState("");
  const [phone, setPhone]                     = useState("");
  const [email, setEmail]                     = useState("");
  const [password, setPassword]               = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible]   = useState(false);
  const [focused, setFocused]                 = useState<Field | null>(null);

  const {
    logoEntranceStyle,
    headingEntranceStyle,
    formAnimStyle,
    ctaAnimStyle,
    logoCollapseStyle,
    headingCollapseStyle,
  } = useRegisterAnimations();

  const handleRegister = () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      Alert.alert("Almost there", "Fill in all fields to continue.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    Alert.alert("Welcome", "Account created successfully.");
    router.back();
  };

  const isFocused = (f: Field) => focused === f;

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
  const strength = getStrength(password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#e74c3c", "#f39c12", "#3498db", "#2ecc71"][strength];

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

        {/* ── Top content ── */}
        <View style={styles.topSection}>

          {/* Logo — height animates to 0, physically removes space */}
          <Animated.View style={[styles.collapseContainer, logoCollapseStyle]}>
            <Animated.View style={[styles.logoInnerWrapper, logoEntranceStyle]}>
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
          </Animated.View>

          {/* Heading — height animates to 0 */}
          <Animated.View style={[styles.collapseContainer, headingCollapseStyle]}>
            <Animated.View style={headingEntranceStyle}>
              <Text style={styles.welcomeTitle}>Create Account</Text>
              <Text style={styles.subtitle}>Join and start your journey today</Text>
            </Animated.View>
          </Animated.View>

          {/* Form card */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* Row: First + Last */}
            <View style={styles.row}>
              <View style={[styles.fieldWrapper, { flex: 1, marginRight: scale(8) }]}>
                <Text style={styles.fieldLabel}>FIRST NAME</Text>
                <View style={[styles.inputContainer, isFocused("firstName") && styles.inputFocused]}>
                  <Ionicons name="person-outline" size={moderateScale(15)} color={isFocused("firstName") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Foulen"
                    placeholderTextColor="#444"
                    value={firstName}
                    onChangeText={setFirstName}
                    onFocus={() => setFocused("firstName")}
                    onBlur={() => setFocused(null)}
                  />
                </View>
              </View>
              <View style={[styles.fieldWrapper, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>LAST NAME</Text>
                <View style={[styles.inputContainer, isFocused("lastName") && styles.inputFocused]}>
                  <Ionicons name="person-outline" size={moderateScale(15)} color={isFocused("lastName") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Ben Foulen"
                    placeholderTextColor="#444"
                    value={lastName}
                    onChangeText={setLastName}
                    onFocus={() => setFocused("lastName")}
                    onBlur={() => setFocused(null)}
                  />
                </View>
              </View>
            </View>

            {/* Phone */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>PHONE NUMBER</Text>
              <View style={[styles.inputContainer, isFocused("phone") && styles.inputFocused]}>
                <Ionicons name="call-outline" size={moderateScale(15)} color={isFocused("phone") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="+216 00 000 0000"
                  placeholderTextColor="#444"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setFocused("phone")}
                  onBlur={() => setFocused(null)}
                />
              </View>
            </View>

            {/* Email */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
              <View style={[styles.inputContainer, isFocused("email") && styles.inputFocused]}>
                <Ionicons name="mail-outline" size={moderateScale(15)} color={isFocused("email") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  placeholder="you@example.com"
                  placeholderTextColor="#444"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>PASSWORD</Text>
              <View style={[styles.inputContainer, isFocused("password") && styles.inputFocused]}>
                <Ionicons name="lock-closed-outline" size={moderateScale(15)} color={isFocused("password") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#444"
                  secureTextEntry={!passwordVisible}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                />
                <TouchableOpacity onPress={() => setPasswordVisible(p => !p)} style={styles.eyeBtn}>
                  <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={moderateScale(15)} color="#555" />
                </TouchableOpacity>
              </View>
              {password.length > 0 && (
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

            {/* Confirm Password */}
            <View style={[styles.fieldWrapper, { marginBottom: 0 }]}>
              <View style={styles.labelRow}>
                <Text style={styles.fieldLabel}>CONFIRM PASSWORD</Text>
                {confirmPassword.length > 0 && (
                  <Ionicons
                    name={password === confirmPassword ? "checkmark-circle" : "close-circle"}
                    size={moderateScale(14)}
                    color={password === confirmPassword ? "#2ecc71" : "#e74c3c"}
                  />
                )}
              </View>
              <View style={[
                styles.inputContainer,
                isFocused("confirmPassword") && styles.inputFocused,
                confirmPassword.length > 0 && password === confirmPassword && styles.inputMatch,
                confirmPassword.length > 0 && password !== confirmPassword && styles.inputMismatch,
              ]}>
                <Ionicons name="shield-checkmark-outline" size={moderateScale(15)} color={isFocused("confirmPassword") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#444"
                  secureTextEntry={!confirmVisible}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onFocus={() => setFocused("confirmPassword")}
                  onBlur={() => setFocused(null)}
                />
                <TouchableOpacity onPress={() => setConfirmVisible(p => !p)} style={styles.eyeBtn}>
                  <Ionicons name={confirmVisible ? "eye-off-outline" : "eye-outline"} size={moderateScale(15)} color="#555" />
                </TouchableOpacity>
              </View>
            </View>

          </Animated.View>
        </View>

        {/* ── CTA — absolutely pinned, never moves ── */}
        <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

          <TouchableOpacity activeOpacity={0.88} style={styles.signUpBtn} onPress={handleRegister}>
            <View style={styles.signUpBtnSheen} />
            <Text style={styles.signUpBtnText}>CREATE ACCOUNT</Text>
            <View style={styles.signUpBtnArrow}>
              <Ionicons name="arrow-forward" size={moderateScale(16)} color="#1a0a00" />
            </View>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.orText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity activeOpacity={0.8} style={styles.googleBtn}>
            <View style={styles.googleIconWrapper}>
              <Image source={require("@/assets/Logogoogle.png")} style={styles.googleIcon} />
            </View>
            <Text style={styles.googleBtnText}>Google</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/LoginScreen")}>
  <Text style={styles.footerLink}>Sign in →</Text>
</TouchableOpacity>
          </View>

        </Animated.View>

      </View>
    </TouchableWithoutFeedback>
  );
}