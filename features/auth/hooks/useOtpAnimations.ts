import { useEffect, useRef } from "react";
import { Animated } from "react-native";

export function useOtpAnimations() {
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const slideAnim   = useRef(new Animated.Value(40)).current;
  const iconScale   = useRef(new Animated.Value(0.7)).current;
  const otpSlide    = useRef(new Animated.Value(60)).current;
  const otpOpacity  = useRef(new Animated.Value(0)).current;
  const btnSlide    = useRef(new Animated.Value(40)).current;
  const btnOpacity  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(iconScale,  { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(fadeAnim,   { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(slideAnim,  { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(otpOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(otpSlide,   { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(btnOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(btnSlide,   { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return {
    iconAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }, { scale: iconScale }],
    },
    headingAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }],
    },
    otpAnimStyle: {
      opacity: otpOpacity,
      transform: [{ translateY: otpSlide }],
    },
    ctaAnimStyle: {
      opacity: btnOpacity,
      transform: [{ translateY: btnSlide }],
    },
  };
}