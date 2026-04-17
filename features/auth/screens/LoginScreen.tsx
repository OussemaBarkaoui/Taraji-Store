import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  Animated,
  Image,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { useLoginAnimations } from "@/features/auth/hooks/useLoginAnimations";
import { moderateScale } from "@/shared/utils/responsive";
import { LoginScreenStyles as styles } from "./LoginScreen.styles";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [emailFocused, setEmailFocused]       = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const {
    logoAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useLoginAnimations();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>

        {/* ── Static background ── */}
        <View style={styles.bgBase} />
        <View style={styles.bgGlow1} />
        <View style={styles.bgGlow2} />
        <View style={styles.bgGold} />
        <View style={styles.decoLineTop} />
        <View style={styles.decoLineMid} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>

          {/* Logo */}
          <Animated.View style={[styles.logoWrapper, logoAnimStyle]}>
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
            <Text style={styles.welcomeTitle}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue your journey</Text>
          </Animated.View>

          {/* Form card */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* Email */}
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

            {/* Password */}
            <View style={[styles.fieldWrapper, { marginBottom: 0 }]}>
              <View style={styles.labelRow}>
                <Text style={styles.fieldLabel}>PASSWORD</Text>
                <TouchableOpacity onPress={() => router.push("/auth/forgotPassword")}>
                  <Text style={styles.forgotText}>Forgot?</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.inputContainer, passwordFocused && styles.inputFocused]}>
                <Ionicons
                  name="lock-closed-outline"
                  size={moderateScale(18)}
                  color={passwordFocused ? "#f9b418" : "#555"}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder="••••••••"
                  secureTextEntry={!passwordVisible}
                  placeholderTextColor="#444"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                />
                <TouchableOpacity
                  onPress={() => setPasswordVisible(!passwordVisible)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={passwordVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color="#555"
                  />
                </TouchableOpacity>
              </View>
            </View>

          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            {/* Sign in button */} 
            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.loginBtn}
              onPress={() => router.replace("/(tabs)/home")}
            >
              <View style={styles.loginBtnSheen} />
              <Text style={styles.loginBtnText}>SIGN IN</Text>
              <View style={styles.loginBtnArrow}>
                <Ionicons name="arrow-forward" size={moderateScale(16)} color="#1a0a00" />
              </View>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.orText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Google */}
            <TouchableOpacity activeOpacity={0.8} style={styles.googleBtn}>
              <View style={styles.googleIconWrapper}>
                <Image
                  source={require("@/assets/Logogoogle.png")}
                  style={styles.googleIcon}
                />
              </View>
              <Text style={styles.googleBtnText}>Google</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>New to Taraji? </Text>
              <Link href="/auth/register">
                <Text style={styles.footerLink}>Create account →</Text>
              </Link>
            </View>

          </Animated.View>
        </Animated.View>

      </View>
    </TouchableWithoutFeedback>
  );
}