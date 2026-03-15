import { useEffect, useRef } from "react";
import { Animated, Keyboard, Platform } from "react-native";

export function useLoginAnimations() {
  // --- Entrance animations ---
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const slideAnim   = useRef(new Animated.Value(40)).current;
  const logoScale   = useRef(new Animated.Value(0.7)).current;
  const formSlide   = useRef(new Animated.Value(60)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const btnSlide    = useRef(new Animated.Value(40)).current;
  const btnOpacity  = useRef(new Animated.Value(0)).current;

  // --- Keyboard shift ---
  const keyboardShift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered entrance sequence
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoScale,  { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(fadeAnim,   { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(slideAnim,  { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(formOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(formSlide,   { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(btnOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(btnSlide,   { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
    ]).start();

    // Keyboard listeners
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = Keyboard.addListener(showEvent, (e) => {
      Animated.timing(keyboardShift, {
        toValue: -(e.endCoordinates.height * 0.45),
        duration: Platform.OS === "ios" ? e.duration || 260 : 200,
        useNativeDriver: true,
      }).start();
    });

    const onHide = Keyboard.addListener(hideEvent, (e) => {
      Animated.timing(keyboardShift, {
        toValue: 0,
        duration: Platform.OS === "ios" ? e.duration || 260 : 200,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      onShow.remove();
      onHide.remove();
    };
  }, []);

  return {
    // Logo / heading entrance
    logoAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }, { scale: logoScale }],
    },
    headingAnimStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }],
    },
    // Form card entrance
    formAnimStyle: {
      opacity: formOpacity,
      transform: [{ translateY: formSlide }],
    },
    // CTA buttons entrance
    ctaAnimStyle: {
      opacity: btnOpacity,
      transform: [{ translateY: btnSlide }],
    },
    // Keyboard push
    keyboardShiftStyle: {
      transform: [{ translateY: keyboardShift }],
    },
  };
}