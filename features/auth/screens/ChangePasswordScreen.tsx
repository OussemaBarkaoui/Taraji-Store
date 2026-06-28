import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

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

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { email, otp } = useLocalSearchParams<{ email?: string; otp?: string }>();
  const { mutate: resetPassword, isPending } = useResetPassword();
  const [newPassword, setNewPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newVisible, setNewVisible]           = useState(false);
  const [confirmVisible, setConfirmVisible]   = useState(false);
  const [newFocused, setNewFocused]           = useState(false);
  const [confirmFocused, setConfirmFocused]   = useState(false);

  const {
    iconAnimStyle,
    headingAnimStyle,
    formAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useChangePasswordAnimations();

  const handleUpdate = () => {
    if (!newPassword || !confirmPassword) {
      showAlert({
        title: t("auth.holdOn"),
        message: t("auth.fillBothPasswords"),
        tone: "warning",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      showAlert({
        title: t("auth.mismatch"),
        message: t("auth.passwordsNoMatch"),
        tone: "warning",
      });
      return;
    }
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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>

        <AuthBackground styles={styles} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>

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
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>{t("auth.newPassword")}</Text>
              <View style={[styles.inputContainer, newFocused && styles.inputFocused]}>
                <Ionicons
                  name="lock-closed-outline"
                  size={moderateScale(18)}
                  color={newFocused ? "#f9b418" : "#555"}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder={t("auth.passwordPlaceholder")}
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

              <PasswordStrengthMeter styles={styles} password={newPassword} />
            </View>

            {/* Confirm password */}
            <AuthInputField
              styles={styles}
              label={t("auth.confirmPassword")}
              iconName="shield-checkmark-outline"
              focused={confirmFocused}
              onFocus={() => setConfirmFocused(true)}
              onBlur={() => setConfirmFocused(false)}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!confirmVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              match={confirmPassword.length > 0 && newPassword === confirmPassword}
              mismatch={confirmPassword.length > 0 && newPassword !== confirmPassword}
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
                >
                  <Ionicons
                    name={confirmVisible ? "eye-off-outline" : "eye-outline"}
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
              label={t("auth.updatePassword")}
              onPress={handleUpdate}
              loading={isPending}
              containerStyle={styles.updateBtn}
              sheenStyle={styles.updateBtnSheen}
              textStyle={styles.updateBtnText}
              arrowStyle={styles.updateBtnArrow}
              iconName="checkmark"
            />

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
              <Text style={styles.backBtnText}>{t("auth.back")}</Text>
            </TouchableOpacity>

          </Animated.View>
        </Animated.View>

      </View>
    </TouchableWithoutFeedback>
  );
}
