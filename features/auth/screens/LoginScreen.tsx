import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AuthBackground from "@/features/auth/components/AuthBackground";
import { showAlert } from "@/shared/components/ConfirmDialog";
import { showToast } from "@/shared/components/Toast";
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthFooterLink from "@/features/auth/components/AuthFooterLink";
import AuthGoogleButton from "@/features/auth/components/AuthGoogleButton";
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useLoginAnimations } from "@/features/auth/hooks/useLoginAnimations";
import { useLogin } from "@/features/auth/hooks/useAuth";
import { isValidEmail } from "@/features/auth/lib/validation";
import { moderateScale } from "@/shared/utils/responsive";
import { LoginScreenStyles as styles } from "./LoginScreen.styles";

type FieldErrors = { email?: string; password?: string };

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [emailFocused, setEmailFocused]       = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [errors, setErrors]             = useState<FieldErrors>({});

  const {
    logoAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
  } = useLoginAnimations();

  const { mutate: login, isPending } = useLogin();

  const handleGoogleComingSoon = () => {
    showToast({
      kind: "info",
      title: t("auth.googleComingSoonTitle"),
      message: t("auth.googleComingSoonMsg"),
    });
  };

  const handleLogin = () => {
    const nextErrors: FieldErrors = {};
    if (!email.trim()) nextErrors.email = t("auth.emailRequired");
    else if (!isValidEmail(email)) nextErrors.email = t("auth.emailInvalid");
    if (!password) nextErrors.password = t("auth.passwordRequired");

    if (nextErrors.email || nextErrors.password) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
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
    <View style={styles.root}>

      <AuthBackground styles={styles} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={[styles.content, { flexGrow: 1, flex: undefined }]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
          <View style={{ height: insets.top }} />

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
              onChangeText={(v) => {
                setEmail(v);
                if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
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
              onChangeText={(v) => {
                setPassword(v);
                if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
              }}
              placeholder="••••••••"
              secureTextEntry={!passwordVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              error={errors.password}
              labelRight={
                <TouchableOpacity
                  onPress={() => router.push("/auth/forgotPassword")}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityRole="link"
                  accessibilityLabel={t("auth.forgot")}
                >
                  <Text style={styles.forgotText}>{t("auth.forgot")}</Text>
                </TouchableOpacity>
              }
              rightSlot={
                <TouchableOpacity
                  onPress={() => setPasswordVisible(!passwordVisible)}
                  style={styles.eyeBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityRole="button"
                  accessibilityLabel={passwordVisible ? t("auth.hidePassword") : t("auth.showPassword")}
                  accessibilityState={{ expanded: passwordVisible }}
                >
                  <Ionicons
                    name={passwordVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color={passwordFocused ? "#f9b418" : "#8a8a8a"}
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
              textStyle={styles.loginBtnText}
              arrowStyle={styles.loginBtnArrow}
            />

            <AuthDivider styles={styles} label={t("auth.orContinue")} />

            <AuthGoogleButton styles={styles} onPress={handleGoogleComingSoon} />

            <AuthFooterLink
              styles={styles}
              text={t("auth.newToTaraji")}
              linkText={t("auth.createAccountLink")}
              href="/auth/register"
            />

          </Animated.View>

          <View style={{ height: insets.bottom }} />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

    </View>
  );
}
