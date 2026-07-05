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
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useForgotPasswordAnimations } from "@/features/auth/hooks/useForgotPasswordAnimations";
import { useForgotPassword } from "@/features/auth/hooks/useAuth";
import { isValidEmail } from "@/features/auth/lib/validation";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";

import { ForgotPasswordScreenStyles as styles } from "./ForgotPasswordScreen.styles";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [email, setEmail]       = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [emailError, setEmailError]     = useState<string | undefined>();

  const {
    iconAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
  } = useForgotPasswordAnimations();

  const { mutate: forgot, isPending } = useForgotPassword();

  const handleReset = () => {
    if (!email.trim()) {
      setEmailError(t("auth.emailRequired"));
      return;
    }
    if (!isValidEmail(email)) {
      setEmailError(t("auth.emailInvalid"));
      return;
    }
    setEmailError(undefined);
    forgot(
      { email: email.trim() },
      {
        onSuccess: async () => {
          await showAlert({
            title: t("auth.checkInbox"),
            message: t("auth.resetCodeSent"),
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
            t("auth.couldNotSendReset");
          showAlert({
            title: t("auth.requestFailed"),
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

          {/* Icon badge */}
          <Animated.View style={[styles.iconWrapper, iconAnimStyle]}>
            <AuthLogoBadge styles={styles} />
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>{t("auth.forgotTitle")}</Text>
            <Text style={styles.helper}>{t("auth.forgotHelper")}</Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>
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
                if (emailError) setEmailError(undefined);
              }}
              placeholder={t("auth.emailPlaceholder")}
              keyboardType="email-address"
              autoCapitalize="none"
              error={emailError}
            />
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            <AuthSubmitButton
              label={t("auth.sendResetLink")}
              onPress={handleReset}
              loading={isPending}
              containerStyle={styles.sendBtn}
              textStyle={styles.sendBtnText}
              arrowStyle={styles.sendBtnArrow}
            />

            <AuthDivider styles={styles} label={t("auth.rememberedIt")} />

            {/* Back to login */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel={t("auth.backToSignIn")}
            >
              <Ionicons name="arrow-back-outline" size={moderateScale(16)} color="rgba(255,255,255,0.5)" style={{ marginRight: scale(8) }} />
              <Text style={styles.backBtnText}>{t("auth.backToSignIn")}</Text>
            </TouchableOpacity>

          </Animated.View>

          <View style={{ height: insets.bottom }} />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

    </View>
  );
}
