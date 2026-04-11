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

import { useForgotPasswordAnimations } from "@/features/auth/hooks/useForgotPasswordAnimations";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";

import { ForgotPasswordScreenStyles as styles } from "./ForgotPasswordScreen.styles";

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
    router.push("/auth/otpVerification");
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
              onPress={() => router.push("/auth/login")}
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