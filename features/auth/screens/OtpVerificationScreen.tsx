import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AuthBackground from "@/features/auth/components/AuthBackground";
import { showAlert } from "@/shared/components/ConfirmDialog";
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useOtpAnimations } from "@/features/auth/hooks/useOtpAnimations";
import {
  useForgotPassword,
  useVerifyOtp,
} from "@/features/auth/hooks/useAuth";
import { moderateScale, scale, verticalScale } from "@/shared/utils/responsive";
import { OtpVerificationScreenStyles as styles } from "./OtpVerificationScreen.styles";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_S = 30;

export default function OtpVerificationScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_S);
  const [incomplete, setIncomplete] = useState(false);
  const hiddenInputRef = useRef<TextInput | null>(null);
  const scrollRef = useRef<ScrollView | null>(null);
  const otpCardY = useRef(0);
  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => code[i] ?? "");

  const { mutate: verify, isPending } = useVerifyOtp();
  const { mutate: resend, isPending: isResending } = useForgotPassword();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const {
    iconAnimStyle,
    headingAnimStyle,
    otpAnimStyle,
    ctaAnimStyle,
  } = useOtpAnimations();

  useEffect(() => {
    // Small delay so entrance animation plays before keyboard pops. Then,
    // once the keyboard is up, scroll the OTP card into view — on small
    // screens (iPhone SE, 640pt Androids) it sits below the fold and iOS
    // won't auto-scroll to the visually-hidden input driving the boxes.
    const focusT = setTimeout(() => hiddenInputRef.current?.focus(), 700);
    const scrollT = setTimeout(() => {
      scrollRef.current?.scrollTo({
        y: Math.max(0, otpCardY.current - verticalScale(24)),
        animated: true,
      });
    }, 1100);
    return () => {
      clearTimeout(focusT);
      clearTimeout(scrollT);
    };
  }, []);

  const handleVerify = (candidate = code) => {
    if (candidate.length < OTP_LENGTH) {
      setIncomplete(true);
      return;
    }
    setIncomplete(false);
    if (!email) {
      showAlert({
        title: t("auth.missingEmail"),
        message: t("auth.restartReset"),
        tone: "warning",
      });
      return;
    }
    verify(
      { email, otp: candidate },
      {
        onSuccess: () =>
          router.push({
            pathname: "/auth/changePassword",
            params: { email, otp: candidate },
          }),
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            t("auth.invalidCodeMsg");
          showAlert({
            title: t("auth.verificationFailed"),
            message: String(message),
            tone: "danger",
          });
        },
      },
    );
  };

  const handleCodeChange = (value: string) => {
    const sanitized = value.replace(/[^0-9]/g, "").slice(0, OTP_LENGTH);
    setCode(sanitized);
    if (incomplete) setIncomplete(false);

    if (sanitized.length === OTP_LENGTH) {
      Keyboard.dismiss();
      // Small delay so the user can see the last digit land before we submit.
      setTimeout(() => handleVerify(sanitized), 250);
    }
  };

  const handleResend = () => {
    if (cooldown > 0 || isResending) return;
    if (!email) {
      showAlert({
        title: t("auth.missingEmail"),
        message: t("auth.restartReset"),
        tone: "warning",
      });
      return;
    }
    resend(
      { email },
      {
        onSuccess: () => {
          setCooldown(RESEND_COOLDOWN_S);
          showAlert({
            title: t("auth.codeSent"),
            message: t("auth.codeSentMsg"),
            tone: "success",
          });
        },
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            t("auth.resendFailedMsg");
          showAlert({
            title: t("auth.resendFailed"),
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
            ref={scrollRef}
            contentContainerStyle={[styles.content, { flexGrow: 1, flex: undefined }]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
          <View style={{ height: insets.top }} />

          <Animated.View style={[styles.logoWrapper, iconAnimStyle]}>
            <AuthLogoBadge styles={styles} />
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>{t("auth.otpTitle")}</Text>
            <Text style={styles.helper}>{t("auth.otpHelper")}</Text>
          </Animated.View>

          {/* OTP inputs — one real (hidden) TextInput drives all 6 visual
              boxes, so paste, native one-time-code autofill, and backspace
              all behave like normal text editing instead of 6 synthetic
              single-char fields fighting each other. */}
          <Animated.View
            style={[styles.otpCard, otpAnimStyle]}
            onLayout={(e) => {
              otpCardY.current = e.nativeEvent.layout.y;
            }}
          >
            <Text style={styles.fieldLabel}>{t("auth.verificationCode")}</Text>
            <TouchableWithoutFeedback onPress={() => hiddenInputRef.current?.focus()}>
              <View style={styles.otpRow}>
                {digits.map((digit, index) => (
                  <View
                    key={index}
                    style={[
                      styles.otpBox,
                      digit ? styles.otpBoxFilled : null,
                      index === code.length ? styles.otpBoxActive : null,
                      incomplete ? styles.otpBoxError : null,
                    ]}
                  >
                    <Text style={styles.otpInput}>{digit}</Text>
                    {/* Gold dot under each filled digit */}
                    {digit ? <View style={styles.filledDot} /> : null}
                  </View>
                ))}
              </View>
            </TouchableWithoutFeedback>
            <TextInput
              ref={hiddenInputRef}
              style={styles.otpHiddenInput}
              keyboardType="number-pad"
              maxLength={OTP_LENGTH}
              value={code}
              onChangeText={handleCodeChange}
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              accessibilityLabel={t("auth.verificationCode")}
              selectionColor="#f9b418"
            />

            {incomplete ? (
              <Text style={styles.otpErrorText}>{t("auth.otpIncomplete")}</Text>
            ) : null}

            {/* Resend */}
            <TouchableOpacity
              onPress={handleResend}
              style={styles.resendRow}
              disabled={isResending || cooldown > 0}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="button"
              accessibilityLabel={t("auth.resendCode")}
              accessibilityState={{ disabled: isResending || cooldown > 0, busy: isResending }}
            >
              <Text style={styles.resendText}>{t("auth.didntReceive")}</Text>
              <Text
                style={[styles.resendLink, cooldown > 0 && { opacity: 0.45 }]}
              >
                {isResending
                  ? t("auth.sending")
                  : cooldown > 0
                  ? t("auth.resendIn", { count: cooldown })
                  : t("auth.resendCode")}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>
            <AuthSubmitButton
              label={t("auth.verifyCode")}
              onPress={() => handleVerify()}
              loading={isPending}
              containerStyle={styles.verifyBtn}
              textStyle={styles.verifyBtnText}
              arrowStyle={styles.verifyBtnArrow}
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
