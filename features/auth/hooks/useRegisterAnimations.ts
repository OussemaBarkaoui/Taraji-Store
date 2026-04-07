import { useEffect, useRef } from "react";
import { Animated, Keyboard, Platform } from "react-native";
import { vh, vw, verticalScale } from "@/shared/utils/responsive";

const LOGO_HEIGHT   = vh(16);
const HEADING_HEIGHT = vh(13);

export function useRegisterAnimations() {
  // ── Entrance (native driver) ──────────────────────────
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const slideAnim   = useRef(new Animated.Value(40)).current;
  const logoScale   = useRef(new Animated.Value(0.7)).current;
  const formSlide   = useRef(new Animated.Value(60)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const btnSlide    = useRef(new Animated.Value(40)).current;
  const btnOpacity  = useRef(new Animated.Value(0)).current;

  // ── Keyboard collapse (useNativeDriver: FALSE — animates height) ──
  const logoHeight    = useRef(new Animated.Value(LOGO_HEIGHT)).current;
  const logoOpacity   = useRef(new Animated.Value(1)).current;
  const headingHeight = useRef(new Animated.Value(HEADING_HEIGHT)).current;
  const headingOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance sequence
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoScale,   { toValue: 1, duration: 550, useNativeDriver: true }),
        Animated.timing(fadeAnim,    { toValue: 1, duration: 550, useNativeDriver: true }),
        Animated.timing(slideAnim,   { toValue: 0, duration: 550, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(formOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(formSlide,   { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(btnOpacity,  { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(btnSlide,    { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
    ]).start();

    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = Keyboard.addListener(showEvent, (e) => {
      const dur = Platform.OS === "ios" ? e.duration || 260 : 220;
      Animated.parallel([
        // Height to 0 — actually removes the space
        Animated.timing(logoHeight,    { toValue: 0, duration: dur, useNativeDriver: false }),
        Animated.timing(logoOpacity,   { toValue: 0, duration: dur * 0.5, useNativeDriver: false }),
        Animated.timing(headingHeight, { toValue: 0, duration: dur, useNativeDriver: false }),
        Animated.timing(headingOpacity, { toValue: 0, duration: dur * 0.5, useNativeDriver: false }),
      ]).start();
    });

    const onHide = Keyboard.addListener(hideEvent, (e) => {
      const dur = Platform.OS === "ios" ? e.duration || 260 : 220;
      Animated.parallel([
        Animated.timing(logoHeight,    { toValue: LOGO_HEIGHT,    duration: dur, useNativeDriver: false }),
        Animated.timing(logoOpacity,   { toValue: 1, duration: dur, useNativeDriver: false }),
        Animated.timing(headingHeight, { toValue: HEADING_HEIGHT, duration: dur, useNativeDriver: false }),
        Animated.timing(headingOpacity, { toValue: 1, duration: dur, useNativeDriver: false }),
      ]).start();
    });

    return () => {
      onShow.remove();
      onHide.remove();
    };
  }, []);

  return {
    // Entrance
    logoEntranceStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }, { scale: logoScale }],
    },
    headingEntranceStyle: {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }],
    },
    formAnimStyle: {
      opacity: formOpacity,
      transform: [{ translateY: formSlide }],
    },
    ctaAnimStyle: {
      opacity: btnOpacity,
      transform: [{ translateY: btnSlide }],
    },
    // Collapse — height goes to 0, space is physically removed
    logoCollapseStyle: {
      height: logoHeight,
      opacity: logoOpacity,
    },
    headingCollapseStyle: {
      height: headingHeight,
      opacity: headingOpacity,
    },
  };
}