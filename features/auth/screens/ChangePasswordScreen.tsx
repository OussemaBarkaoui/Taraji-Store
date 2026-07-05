import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import PasswordStrengthMeter from "@/features/auth/components/PasswordStrengthMeter";
import { useChangePasswordAnimations } from "@/features/auth/hooks/useChangePasswordAnimations";
import { useResetPassword } from "@/features/auth/hooks/useAuth";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";

import { ChangePasswordScreenStyles as styles } from "./ChangePasswordScreen.styles";

type FieldErrors = { newPassword?: string; confirmPassword?: string };

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { email, otp } = useLocalSearchParams<{ email?: string; otp?: string }>();
  const { mutate: resetPassword, isPending } = useResetPassword();
  const [newPassword, setNewPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newVisible, setNewVisible]           = useState(false);
  const [confirmVisible, setConfirmVisible]   = useState(false);
  const [newFocused, setNewFocused]           = useState(false);
  const [confirmFocused, setConfirmFocused]   = useState(false);
  const [errors, setErrors]                   = useState<FieldErrors>({});

  const {
    iconAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
  } = useChangePasswordAnimations();

  const handleUpdate = () => {
    const nextErrors: FieldErrors = {};
    if (!newPassword) nextErrors.newPassword = t("auth.newPasswordRequired");
    if (!confirmPassword) nextErrors.confirmPassword = t("auth.confirmPasswordRequired");
    else if (newPassword !== confirmPassword) nextErrors.confirmPassword = t("auth.passwordsNoMatch");

    if (nextErrors.newPassword || nextErrors.confirmPassword) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    if (!email || !otp) {
      showAlert({
        title: t("auth.missingInfo"),
        message: t("auth.restartReset"),
        tone: "warning",
      });
      return;
    }
    resetPassword(
      { email, otp, newPassword },
      {
        onSuccess: async () => {
          await showAlert({
            title: t("auth.success"),
            message: t("auth.passwordUpdated"),
            tone: "success",
          });
          router.replace("/auth/login");
        },
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            t("auth.couldNotUpdatePassword");
          showAlert({
            title: t("auth.updateFailed"),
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
            <AuthLogoBadge styles={styles} showBrand={false} />
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>{t("auth.changeTitle")}</Text>
            <Text style={styles.helper}>{t("auth.changeHelper")}</Text>
          </Animated.View>

          {/* Form */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* New password */}
            <AuthInputField
              styles={styles}
              label={t("auth.newPassword")}
              iconName="lock-closed-outline"
              focused={newFocused}
              onFocus={() => setNewFocused(true)}
              onBlur={() => setNewFocused(false)}
              value={newPassword}
              onChangeText={(v) => {
                setNewPassword(v);
                if (errors.newPassword) setErrors((e) => ({ ...e, newPassword: undefined }));
              }}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!newVisible}
              flexInput
              error={errors.newPassword}
              rightSlot={
                <TouchableOpacity
                  onPress={() => setNewVisible(p => !p)}
                  style={styles.eyeBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityRole="button"
                  accessibilityLabel={newVisible ? t("auth.hidePassword") : t("auth.showPassword")}
                  accessibilityState={{ expanded: newVisible }}
                >
                  <Ionicons
                    name={newVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color={newFocused ? "#f9b418" : "#8a8a8a"}
                  />
                </TouchableOpacity>
              }
            />
            <PasswordStrengthMeter styles={styles} password={newPassword} />

            {/* Confirm password */}
            <AuthInputField
              styles={styles}
              label={t("auth.confirmPassword")}
              iconName="shield-checkmark-outline"
              focused={confirmFocused}
              onFocus={() => setConfirmFocused(true)}
              onBlur={() => setConfirmFocused(false)}
              value={confirmPassword}
              onChangeText={(v) => {
                setConfirmPassword(v);
                if (errors.confirmPassword) setErrors((e) => ({ ...e, confirmPassword: undefined }));
              }}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!confirmVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              match={confirmPassword.length > 0 && newPassword === confirmPassword}
              mismatch={confirmPassword.length > 0 && newPassword !== confirmPassword}
              error={errors.confirmPassword}
              labelRight={
                confirmPassword.length > 0 ? (
                  <Ionicons
                    name={newPassword === confirmPassword ? "checkmark-circle" : "close-circle"}
                    size={moderateScale(16)}
                    color={newPassword === confirmPassword ? "#2ecc71" : "#e74c3c"}
                  />
                ) : null
              }
              rightSlot={
                <TouchableOpacity
                  onPress={() => setConfirmVisible(p => !p)}
                  style={styles.eyeBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityRole="button"
                  accessibilityLabel={confirmVisible ? t("auth.hidePassword") : t("auth.showPassword")}
                  accessibilityState={{ expanded: confirmVisible }}
                >
                  <Ionicons
                    name={confirmVisible ? "eye-off-outline" : "eye-outline"}
                    size={moderateScale(18)}
                    color={confirmFocused ? "#f9b418" : "#8a8a8a"}
                  />
                </TouchableOpacity>
              }
            />

          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

            <AuthSubmitButton
              label={t("auth.updatePassword")}
              onPress={handleUpdate}
              loading={isPending}
              containerStyle={styles.updateBtn}
              textStyle={styles.updateBtnText}
              arrowStyle={styles.updateBtnArrow}
              iconName="checkmark"
            />

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel={t("auth.back")}
            >
              <Ionicons
                name="arrow-back-outline"
                size={moderateScale(16)}
                color="rgba(255,255,255,0.5)"
                style={{ marginRight: scale(8) }}
              />
              <Text style={styles.backBtnText}>{t("auth.back")}</Text>
            </TouchableOpacity>

          </Animated.View>

          <View style={{ height: insets.bottom }} />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

    </View>
  );
}
