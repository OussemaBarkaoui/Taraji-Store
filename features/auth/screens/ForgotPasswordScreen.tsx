import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Animated,
  Keyboard,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import AuthBackground from "@/features/auth/components/AuthBackground";
import { showAlert } from "@/shared/components/ConfirmDialog";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useForgotPasswordAnimations } from "@/features/auth/hooks/useForgotPasswordAnimations";
import { useForgotPassword } from "@/features/auth/hooks/useAuth";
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

  const { mutate: forgot, isPending } = useForgotPassword();

  const handleReset = () => {
    if (!email.trim()) {
      showAlert({
        title: "Missing email",
        message: "Please enter the email tied to your account.",
        tone: "warning",
      });
      return;
    }
    forgot(
      { email: email.trim() },
      {
        onSuccess: async () => {
          await showAlert({
            title: "Check your inbox",
            message: "We sent you a verification code.",
            tone: "success",
          });
          router.push({
            pathname: "/auth/otpVerification",
            params: { email: email.trim() },
          });
        },
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            "Could not send reset code. Try again.";
          showAlert({
            title: "Request failed",
            message: String(message),
            tone: "danger",
          });
        },
      },
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>

        <AuthBackground styles={styles} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>

          {/* Icon badge */}
          <Animated.View style={[styles.iconWrapper, iconAnimStyle]}>
            <AuthLogoBadge styles={styles} />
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
            <AuthInputField
              styles={styles}
              label="EMAIL ADDRESS"
              iconName="mail-outline"
              focused={emailFocused}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            <AuthSubmitButton
              label="SEND RESET LINK"
              onPress={handleReset}
              loading={isPending}
              containerStyle={styles.sendBtn}
              sheenStyle={styles.sendBtnSheen}
              textStyle={styles.sendBtnText}
              arrowStyle={styles.sendBtnArrow}
            />

            <AuthDivider styles={styles} label="remembered it?" />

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
