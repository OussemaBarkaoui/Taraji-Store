import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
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
import AuthLogoBadge from "@/features/auth/components/AuthLogoBadge";
import AuthSubmitButton from "@/features/auth/components/AuthSubmitButton";
import { useOtpAnimations } from "@/features/auth/hooks/useOtpAnimations";
import {
  useForgotPassword,
  useVerifyOtp,
} from "@/features/auth/hooks/useAuth";
import { moderateScale, scale } from "@/shared/utils/responsive";
import { OtpVerificationScreenStyles as styles } from "./OtpVerificationScreen.styles";

const OTP_LENGTH = 6;

export default function OtpVerificationScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const code = digits.join("");

  const { mutate: verify, isPending } = useVerifyOtp();
  const { mutate: resend, isPending: isResending } = useForgotPassword();

  const {
    iconAnimStyle,
    headingAnimStyle,
    otpAnimStyle,
    ctaAnimStyle,
    keyboardShiftStyle,
  } = useOtpAnimations();

  useEffect(() => {
    // Small delay so entrance animation plays before keyboard pops
    const t = setTimeout(() => inputsRef.current[0]?.focus(), 700);
    return () => clearTimeout(t);
  }, []);

  const handleVerify = (candidate = code) => {
    if (candidate.length < OTP_LENGTH) {
      showAlert({
        title: "Invalid code",
        message: "Enter the 6-digit code we sent to your email.",
        tone: "warning",
      });
      return;
    }
    if (!email) {
      showAlert({
        title: "Missing email",
        message: "Please restart the reset flow.",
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
            "Invalid or expired code. Try again.";
          showAlert({
            title: "Verification failed",
            message: String(message),
            tone: "danger",
          });
        },
      },
    );
  };

  const handleDigitChange = (value: string, index: number) => {
    const sanitized = value.replace(/[^0-9]/g, "");
    const nextDigits = [...digits];
    nextDigits[index] = sanitized ? sanitized[sanitized.length - 1] : "";
    setDigits(nextDigits);

    if (sanitized && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
    if (index === OTP_LENGTH - 1 && sanitized) {
      handleVerify(nextDigits.join(""));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (!email) {
      showAlert({
        title: "Missing email",
        message: "Please restart the reset flow.",
        tone: "warning",
      });
      return;
    }
    resend(
      { email },
      {
        onSuccess: () =>
          showAlert({
            title: "Code sent",
            message: "We just sent you another verification code.",
            tone: "success",
          }),
        onError: (err: any) => {
          const message =
            err?.response?.data?.message ||
            err?.message ||
            "Could not resend. Try again.";
          showAlert({
            title: "Resend failed",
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
          <Animated.View style={[styles.logoWrapper, iconAnimStyle]}>
            <AuthLogoBadge styles={styles} />
          </Animated.View>

          {/* Heading */}
          <Animated.View style={headingAnimStyle}>
            <Text style={styles.title}>Check Your{"\n"}Inbox</Text>
            <Text style={styles.helper}>
              Enter the 6-digit code we sent to your email address.
            </Text>
          </Animated.View>

          {/* OTP inputs */}
          <Animated.View style={[styles.otpCard, otpAnimStyle]}>
            <Text style={styles.fieldLabel}>VERIFICATION CODE</Text>
            <View style={styles.otpRow}>
              {digits.map((digit, index) => (
                <View
                  key={index}
                  style={[
                    styles.otpBox,
                    digit ? styles.otpBoxFilled : null,
                    index === digits.findIndex((d) => d === "")
                      ? styles.otpBoxActive
                      : null,
                  ]}
                >
                  <TextInput
                    ref={(ref) => {
                      inputsRef.current[index] = ref;
                    }}
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(value) => handleDigitChange(value, index)}
                    onKeyPress={({ nativeEvent }) =>
                      handleKeyPress(nativeEvent.key, index)
                    }
                    returnKeyType="next"
                    caretHidden
                    selectionColor="#f9b418"
                  />
                  {/* Gold dot under each filled digit */}
                  {digit ? <View style={styles.filledDot} /> : null}
                </View>
              ))}
            </View>

            {/* Resend */}
            <TouchableOpacity
              onPress={handleResend}
              style={styles.resendRow}
              disabled={isResending}
            >
              <Text style={styles.resendText}>Didn't receive it? </Text>
              <Text style={styles.resendLink}>
                {isResending ? "Sending..." : "Resend code"}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>
            <AuthSubmitButton
              label="VERIFY CODE"
              onPress={() => handleVerify()}
              loading={isPending}
              containerStyle={styles.verifyBtn}
              sheenStyle={styles.verifyBtnSheen}
              textStyle={styles.verifyBtnText}
              arrowStyle={styles.verifyBtnArrow}
              iconName="checkmark"
            />

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.backBtn}
              onPress={() => router.push("/auth/forgotPassword")}
            >
              <Ionicons
                name="arrow-back-outline"
                size={moderateScale(16)}
                color="rgba(255,255,255,0.5)"
                style={{ marginRight: scale(8) }}
              />
              <Text style={styles.backBtnText}>Back</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}
