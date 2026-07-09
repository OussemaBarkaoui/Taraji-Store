import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  LayoutChangeEvent,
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
import PasswordStrengthMeter from "@/features/auth/components/PasswordStrengthMeter";
import { useRegisterAnimations } from "@/features/auth/hooks/useRegisterAnimations";
import { useRegister } from "@/features/auth/hooks/useAuth";
import { isValidEmail } from "@/features/auth/lib/validation";
import {
  moderateScale,
  scale,
  verticalScale,
  vh,
} from "@/shared/utils/responsive";
import { RegisterScreenStyles as styles } from "./RegisterScreen.styles";

type Field = "firstName" | "lastName" | "phone" | "email" | "password" | "confirmPassword";
type FieldErrors = Partial<Record<Field, string>>;

export default function RegisterScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [ctaHeight, setCtaHeight] = useState(0);

  const [firstName, setFirstName]             = useState("");
  const [lastName, setLastName]               = useState("");
  const [phone, setPhone]                     = useState("");
  const [email, setEmail]                     = useState("");
  const [password, setPassword]               = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible]   = useState(false);
  const [focused, setFocused]                 = useState<Field | null>(null);
  const [errors, setErrors]                   = useState<FieldErrors>({});
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const clearError = (field: keyof FieldErrors) =>
    setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e));

  // Focusing any field collapses the header (idempotent — safe to call when
  // already collapsed). Driving it from focus, not keyboardDidShow, avoids the
  // Android two-stage jump where the resize lands before the animation starts.
  const handleFocus = (field: Field) => {
    setFocused(field);
    collapse();
  };

  // While typing, the pinned CTA condenses to just the Create Account button
  // — on small phones the full block (divider + Google + footer) would eat
  // most of the keyboard-shrunk viewport.
  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const s = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
    const h = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
    return () => {
      s.remove();
      h.remove();
    };
  }, []);

  const {
    collapse,
    expand,
    logoEntranceStyle,
    headingEntranceStyle,
    formAnimStyle,
    ctaAnimStyle,
    logoCollapseStyle,
    headingCollapseStyle,
  } = useRegisterAnimations();

  // Expand the header back only when the keyboard fully hides (moving focus
  // between fields must NOT re-expand it). Collapse is triggered on focus.
  useEffect(() => {
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const h = Keyboard.addListener(hideEvent, () => expand());
    return () => h.remove();
  }, [expand]);

  const { mutate: registerMutate, isPending } = useRegister();

  const handleGoogleComingSoon = () => {
    showToast({
      kind: "info",
      title: t("auth.googleComingSoonTitle"),
      message: t("auth.googleComingSoonMsg"),
    });
  };

  const handleRegister = () => {
    const nextErrors: FieldErrors = {};
    if (!firstName.trim()) nextErrors.firstName = t("auth.firstNameRequired");
    if (!lastName.trim()) nextErrors.lastName = t("auth.lastNameRequired");
    if (!phone.trim()) nextErrors.phone = t("auth.phoneRequired");
    if (!email.trim()) nextErrors.email = t("auth.emailRequired");
    else if (!isValidEmail(email)) nextErrors.email = t("auth.emailInvalid");
    if (!password) nextErrors.password = t("auth.passwordRequired");
    if (!confirmPassword) nextErrors.confirmPassword = t("auth.confirmPasswordRequired");
    else if (password !== confirmPassword) nextErrors.confirmPassword = t("auth.passwordsNoMatch");

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    registerMutate(
      {
        email: email.trim(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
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

  const handleCtaLayout = (e: LayoutChangeEvent) =>
    setCtaHeight(e.nativeEvent.layout.height);

  return (
    <View style={styles.root}>

      <AuthBackground styles={styles} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={[
              styles.topSection,
              { flexGrow: 1, flex: undefined, paddingBottom: ctaHeight + vh(2) },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
          <View style={{ height: insets.top }} />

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
                onFocus={() => handleFocus("firstName")}
                onBlur={() => setFocused(null)}
                value={firstName}
                onChangeText={(v) => { setFirstName(v); clearError("firstName"); }}
                placeholder={t("auth.firstNamePlaceholder")}
                wrapperStyle={{ flex: 1, marginRight: scale(8) }}
                error={errors.firstName}
              />
              <AuthInputField
                styles={styles}
                label={t("auth.lastName")}
                iconName="person-outline"
                iconSize={iconSize}
                focused={isFocused("lastName")}
                onFocus={() => handleFocus("lastName")}
                onBlur={() => setFocused(null)}
                value={lastName}
                onChangeText={(v) => { setLastName(v); clearError("lastName"); }}
                placeholder={t("auth.lastNamePlaceholder")}
                wrapperStyle={{ flex: 1 }}
                error={errors.lastName}
              />
            </View>

            {/* Phone */}
            <AuthInputField
              styles={styles}
              label={t("auth.phone")}
              iconName="call-outline"
              iconSize={iconSize}
              focused={isFocused("phone")}
              onFocus={() => handleFocus("phone")}
              onBlur={() => setFocused(null)}
              value={phone}
              onChangeText={(v) => { setPhone(v); clearError("phone"); }}
              placeholder={t("auth.phonePlaceholder")}
              keyboardType="phone-pad"
              error={errors.phone}
            />

            {/* Email */}
            <AuthInputField
              styles={styles}
              label={t("auth.email")}
              iconName="mail-outline"
              iconSize={iconSize}
              focused={isFocused("email")}
              onFocus={() => handleFocus("email")}
              onBlur={() => setFocused(null)}
              value={email}
              onChangeText={(v) => { setEmail(v); clearError("email"); }}
              placeholder={t("auth.emailPlaceholder")}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            {/* Password */}
            <AuthInputField
              styles={styles}
              label={t("auth.password")}
              iconName="lock-closed-outline"
              iconSize={iconSize}
              focused={isFocused("password")}
              onFocus={() => handleFocus("password")}
              onBlur={() => setFocused(null)}
              value={password}
              onChangeText={(v) => { setPassword(v); clearError("password"); }}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!passwordVisible}
              flexInput
              error={errors.password}
              rightSlot={
                <TouchableOpacity
                  onPress={() => setPasswordVisible(p => !p)}
                  style={styles.eyeBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  accessibilityRole="button"
                  accessibilityLabel={passwordVisible ? t("auth.hidePassword") : t("auth.showPassword")}
                  accessibilityState={{ expanded: passwordVisible }}
                >
                  <Ionicons
                    name={passwordVisible ? "eye-off-outline" : "eye-outline"}
                    size={iconSize}
                    color={isFocused("password") ? "#f9b418" : "#8a8a8a"}
                  />
                </TouchableOpacity>
              }
            />
            <PasswordStrengthMeter styles={styles} password={password} />

            {/* Confirm Password */}
            <AuthInputField
              styles={styles}
              label={t("auth.confirmPassword")}
              iconName="shield-checkmark-outline"
              iconSize={iconSize}
              focused={isFocused("confirmPassword")}
              onFocus={() => handleFocus("confirmPassword")}
              onBlur={() => setFocused(null)}
              value={confirmPassword}
              onChangeText={(v) => { setConfirmPassword(v); clearError("confirmPassword"); }}
              placeholder={t("auth.passwordPlaceholder")}
              secureTextEntry={!confirmVisible}
              flexInput
              wrapperStyle={{ marginBottom: 0 }}
              match={confirmPassword.length > 0 && password === confirmPassword}
              mismatch={confirmPassword.length > 0 && password !== confirmPassword}
              error={errors.confirmPassword}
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
                    size={iconSize}
                    color={isFocused("confirmPassword") ? "#f9b418" : "#8a8a8a"}
                  />
                </TouchableOpacity>
              }
            />

          </Animated.View>
          </ScrollView>
        </TouchableWithoutFeedback>

        {/* ── CTA — pinned to bottom, height-measured so the form never hides behind it ── */}
        <Animated.View
          style={[
            styles.ctaSection,
            ctaAnimStyle,
            { paddingBottom: verticalScale(24) + insets.bottom },
          ]}
          onLayout={handleCtaLayout}
        >

          <AuthSubmitButton
            label={t("auth.createAccountBtn")}
            onPress={handleRegister}
            loading={isPending}
            containerStyle={styles.signUpBtn}
            textStyle={styles.signUpBtnText}
            arrowStyle={styles.signUpBtnArrow}
          />

          {!keyboardVisible && (
            <>
              <AuthDivider styles={styles} label={t("auth.orContinue")} />

              <AuthGoogleButton styles={styles} onPress={handleGoogleComingSoon} />

              <AuthFooterLink
                styles={styles}
                text={t("auth.haveAccount")}
                linkText={t("auth.signInLink")}
                onPress={() => router.push("/auth/login")}
              />
            </>
          )}

        </Animated.View>
      </KeyboardAvoidingView>

    </View>
  );
}
