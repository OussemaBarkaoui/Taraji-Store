import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { useOtpAnimations } from "@/features/auth/hooks/useOtpAnimations";
import { moderateScale, scale } from "@/shared/utils/responsive";
import { OtpVerificationScreenStyles as styles } from "./OtpVerificationScreen.styles";

const OTP_LENGTH = 6;

export default function OtpVerificationScreen() {
  const router = useRouter();
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef<Array<TextInput | null>>([]);
  const code = digits.join("");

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
      Alert.alert(
        "Invalid code",
        "Enter the 6-digit code we sent to your email.",
      );
      return;
    }
    router.push("/auth/changePassword");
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
    Alert.alert("Code sent", "We just sent you another verification code.");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.root}>
        {/* ── Background ── */}
        <View style={styles.bgBase} />
        <View style={styles.bgGlow1} />
        <View style={styles.bgGlow2} />
        <View style={styles.bgGold} />
        <View style={styles.decoLineTop} />
        <View style={styles.decoLineMid} />

        {/* ── Shifting content ── */}
        <Animated.View style={[styles.content, keyboardShiftStyle]}>
          <Animated.View style={[styles.logoWrapper, iconAnimStyle]}>
            <View style={styles.logoBadge}>
              <View style={styles.logoRingOuter} />
              <View style={styles.logoRingInner} />
              <View style={styles.logoInner}>
                <Image
                  source={require("@/assets/tarajistore.png")}
                  style={styles.logo}
                />
              </View>
            </View>
            <View style={styles.brandRow}>
              <View style={styles.brandLine} />
              <Text style={styles.brandName}>TARAJI</Text>
              <View style={styles.brandLine} />
            </View>
            <Text style={styles.brandTagline}>STORE</Text>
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
            <TouchableOpacity onPress={handleResend} style={styles.resendRow}>
              <Text style={styles.resendText}>Didn't receive it? </Text>
              <Text style={styles.resendLink}>Resend code</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* CTA */}
          <Animated.View style={[styles.ctaSection, ctaAnimStyle]}>
            <TouchableOpacity
              activeOpacity={0.88}
              style={styles.verifyBtn}
              onPress={() => handleVerify()}
            >
              <View style={styles.verifyBtnSheen} />
              <Text style={styles.verifyBtnText}>VERIFY CODE</Text>
              <View style={styles.verifyBtnArrow}>
                <Ionicons
                  name="checkmark"
                  size={moderateScale(16)}
                  color="#1a0a00"
                />
              </View>
            </TouchableOpacity>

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
