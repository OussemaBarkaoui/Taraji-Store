import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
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
import AuthFooterLink from "@/features/auth/components/AuthFooterLink";
import AuthGoogleButton from "@/features/auth/components/AuthGoogleButton";
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useLoginAnimations } from "@/features/auth/hooks/useLoginAnimations";
import { useLogin } from "@/features/auth/hooks/useAuth";
import { moderateScale } from "@/shared/utils/responsive";
import { LoginScreenStyles as styles } from "./LoginScreen.styles";

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useTranslation();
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

  const { mutate: login, isPending } = useLogin();

  const handleLogin = () => {
    if (!email.trim() || !password) {
      showAlert({
        title: t("auth.missingFields"),
        message: t("auth.missingLoginMsg"),
        tone: "warning",
      });
      return;
    }
    login(
      { email: email.trim(), password },
      {
        onSuccess: () => router.replace("/(tabs)/home"),
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            t("auth.loginFailedMsg");
          showAlert({
            title: t("auth.loginFailed"),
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

          {/* Logo */}
          <Animated.View style={[styles.logoWrapper, logoAnimStyle]}>
            <AuthLogoBadge styles={styles} />
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.welcomeTitle}>{t("auth.welcomeBack")}</Text>
            <Text style={styles.subtitle}>{t("auth.signInSubtitle")}</Text>
          </Animated.View>

          {/* Form card */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* Email */}
            <AuthInputField
              styles={styles}
              label={t("auth.email")}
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

            {/* Password */}
            <AuthInputField
              styles={styles}
              label={t("auth.password")}
              iconName="lock-closed-outline"
              focused={passwordFocused}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry={!passwordVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              labelRight={
                <TouchableOpacity onPress={() => router.push("/auth/forgotPassword")}>
                  <Text style={styles.forgotText}>{t("auth.forgot")}</Text>
                </TouchableOpacity>
              }
              rightSlot={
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
              }
            />

          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            <AuthSubmitButton
              label={t("auth.signIn")}
              onPress={handleLogin}
              loading={isPending}
              containerStyle={styles.loginBtn}
              sheenStyle={styles.loginBtnSheen}
              textStyle={styles.loginBtnText}
              arrowStyle={styles.loginBtnArrow}
            />

            <AuthDivider styles={styles} label={t("auth.orContinue")} />

            <AuthGoogleButton styles={styles} />

            <AuthFooterLink
              styles={styles}
              text={t("auth.newToTaraji")}
              linkText={t("auth.createAccountLink")}
              href="/auth/register"
            />

          </Animated.View>
        </Animated.View>

      </View>
    </TouchableWithoutFeedback>
  );
}
