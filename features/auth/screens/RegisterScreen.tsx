import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
import AuthDivider from "@/features/auth/components/AuthDivider";
import AuthFooterLink from "@/features/auth/components/AuthFooterLink";
import AuthGoogleButton from "@/features/auth/components/AuthGoogleButton";
import AuthInputField from "@/features/auth/components/AuthInputField";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import PasswordStrengthMeter from "@/features/auth/components/PasswordStrengthMeter";
import { useRegisterAnimations } from "@/features/auth/hooks/useRegisterAnimations";
import { useRegister } from "@/features/auth/hooks/useAuth";
import {
  moderateScale,
  scale,
} from "@/shared/utils/responsive";
import { RegisterScreenStyles as styles } from "./RegisterScreen.styles";

type Field = "firstName" | "lastName" | "phone" | "email" | "password" | "confirmPassword";

export default function RegisterScreen() {
  const router = useRouter();
  const { t } = useTranslation();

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

  const { mutate: registerMutate, isPending } = useRegister();

  const handleRegister = () => {
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      showAlert({
        title: t("auth.almostThere"),
        message: t("auth.fillAllFields"),
        tone: "warning",
      });
      return;
    }
    if (password !== confirmPassword) {
      showAlert({
        title: t("auth.errorTitle"),
        message: t("auth.passwordsNoMatch"),
        tone: "warning",
      });
      return;
    }
    registerMutate(
      {
        email: email.trim(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim() || undefined,
      },
      {
        onSuccess: () => router.replace("/(tabs)/home"),
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            t("auth.registrationFailedMsg");
          showAlert({
            title: t("auth.registrationFailed"),
            message: String(message),
            tone: "danger",
          });
        },
      },
    );
  };

  const isFocused = (f: Field) => focused === f;
  const iconSize = moderateScale(15);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>

        <AuthBackground styles={styles} />

        {/* ── Top content ── */}
        <View style={styles.topSection}>

          {/* Logo — height animates to 0, physically removes space */}
          <Animated.View style={[styles.collapseContainer, logoCollapseStyle]}>
            <Animated.View style={[styles.logoInnerWrapper, logoEntranceStyle]}>
              <AuthLogoBadge styles={styles} />
            </Animated.View>
          </Animated.View>

          {/* Heading — height animates to 0 */}
          <Animated.View style={[styles.collapseContainer, headingCollapseStyle]}>
            <Animated.View style={headingEntranceStyle}>
              <Text style={styles.welcomeTitle}>{t("auth.createAccount")}</Text>
              <Text style={styles.subtitle}>{t("auth.registerSubtitle")}</Text>
            </Animated.View>
          </Animated.View>

          {/* Form card */}
          <Animated.View style={[styles.formCard, formAnimStyle]}>

            {/* Row: First + Last */}
            <View style={styles.row}>
              <AuthInputField
                styles={styles}
                label={t("auth.firstName")}
                iconName="person-outline"
                iconSize={iconSize}
                focused={isFocused("firstName")}
                onFocus={() => setFocused("firstName")}
                onBlur={() => setFocused(null)}
                value={firstName}
                onChangeText={setFirstName}
                placeholder={t("auth.firstNamePlaceholder")}
                wrapperStyle={{ flex: 1, marginRight: scale(8) }}
              />
              <AuthInputField
                styles={styles}
                label={t("auth.lastName")}
                iconName="person-outline"
                iconSize={iconSize}
                focused={isFocused("lastName")}
                onFocus={() => setFocused("lastName")}
                onBlur={() => setFocused(null)}
                value={lastName}
                onChangeText={setLastName}
                placeholder={t("auth.lastNamePlaceholder")}
                wrapperStyle={{ flex: 1 }}
              />
            </View>

            {/* Phone */}
            <AuthInputField
              styles={styles}
              label={t("auth.phone")}
              iconName="call-outline"
              iconSize={iconSize}
              focused={isFocused("phone")}
              onFocus={() => setFocused("phone")}
              onBlur={() => setFocused(null)}
              value={phone}
              onChangeText={setPhone}
              placeholder={t("auth.phonePlaceholder")}
              keyboardType="phone-pad"
            />

            {/* Email */}
            <AuthInputField
              styles={styles}
              label={t("auth.email")}
              iconName="mail-outline"
              iconSize={iconSize}
              focused={isFocused("email")}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
              value={email}
              onChangeText={setEmail}
              placeholder={t("auth.emailPlaceholder")}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Password */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>{t("auth.password")}</Text>
              <View style={[styles.inputContainer, isFocused("password") && styles.inputFocused]}>
                <Ionicons name="lock-closed-outline" size={iconSize} color={isFocused("password") ? "#f9b418" : "#555"} style={styles.inputIcon} />
                <TextInput
                  style={[styles.textInput, { flex: 1 }]}
                  placeholder={t("auth.passwordPlaceholder")}
                  placeholderTextColor="#444"
                  secureTextEntry={!passwordVisible}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                />
                <TouchableOpacity onPress={() => setPasswordVisible(p => !p)} style={styles.eyeBtn}>
                  <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={iconSize} color="#555" />
                </TouchableOpacity>
              </View>
              <PasswordStrengthMeter styles={styles} password={password} />
            </View>

            {/* Confirm Password */}
            <AuthInputField
              styles={styles}
              label={t("auth.confirmPassword")}
              iconName="shield-checkmark-outline"
              iconSize={iconSize}
              focused={isFocused("confirmPassword")}
              onFocus={() => setFocused("confirmPassword")}
              onBlur={() => setFocused(null)}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!confirmVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              match={confirmPassword.length > 0 && password === confirmPassword}
              mismatch={confirmPassword.length > 0 && password !== confirmPassword}
              labelRight={
                confirmPassword.length > 0 ? (
                  <Ionicons
                    name={password === confirmPassword ? "checkmark-circle" : "close-circle"}
                    size={moderateScale(14)}
                    color={password === confirmPassword ? "#2ecc71" : "#e74c3c"}
                  />
                ) : null
              }
              rightSlot={
                <TouchableOpacity onPress={() => setConfirmVisible(p => !p)} style={styles.eyeBtn}>
                  <Ionicons name={confirmVisible ? "eye-off-outline" : "eye-outline"} size={iconSize} color="#555" />
                </TouchableOpacity>
              }
            />

          </Animated.View>
        </View>

        {/* ── CTA — absolutely pinned, never moves ── */}
        <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>

          <AuthSubmitButton
            label={t("auth.createAccountBtn")}
            onPress={handleRegister}
            loading={isPending}
            containerStyle={styles.signUpBtn}
            sheenStyle={styles.signUpBtnSheen}
            textStyle={styles.signUpBtnText}
            arrowStyle={styles.signUpBtnArrow}
          />

          <AuthDivider styles={styles} label={t("auth.orContinue")} />

          <AuthGoogleButton styles={styles} />

          <AuthFooterLink
            styles={styles}
            text={t("auth.haveAccount")}
            linkText={t("auth.signInLink")}
            onPress={() => router.push("/auth/login")}
          />

        </Animated.View>

      </View>
    </TouchableWithoutFeedback>
  );
}
