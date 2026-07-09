import { useCallback, useEffect, useRef } from "react";
import { Animated } from "react-native";
import { vw, verticalScale } from "@/shared/utils/responsive";

// Collapse caps are MAX heights, not fixed heights: the containers animate
// maxHeight 0 ↔ cap, so open content self-sizes and never clips. The logo
// block's content is width-driven (badge is vw(28)), so its cap must be
// width-derived too — a vh() cap clips on wide/short screens.
const LOGO_MAX_HEIGHT    = vw(28) + verticalScale(60);
const HEADING_MAX_HEIGHT = verticalScale(130);

export function useRegisterAnimations() {
  // ── Entrance (native driver) ──────────────────────────
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const slideAnim   = useRef(new Animated.Value(40)).current;
  const logoScale   = useRef(new Animated.Value(0.7)).current;
  const formSlide   = useRef(new Animated.Value(60)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const btnSlide    = useRef(new Animated.Value(40)).current;
  const btnOpacity  = useRef(new Animated.Value(0)).current;

  // ── Keyboard collapse (useNativeDriver: FALSE — animates maxHeight) ──
  const logoHeight    = useRef(new Animated.Value(LOGO_MAX_HEIGHT)).current;
  const logoOpacity   = useRef(new Animated.Value(1)).current;
  const headingHeight = useRef(new Animated.Value(HEADING_MAX_HEIGHT)).current;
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
  }, []);

  // Collapse/expand are driven imperatively by the screen — collapse on field
  // FOCUS (fires the instant a field is tapped, before the keyboard begins
  // animating on either platform, so there's no Android two-stage jump) and
  // expand only when the keyboard fully hides.
  const collapse = useCallback(() => {
    Animated.parallel([
      Animated.timing(logoHeight,    { toValue: 0, duration: 220, useNativeDriver: false }),
      Animated.timing(logoOpacity,   { toValue: 0, duration: 110, useNativeDriver: false }),
      Animated.timing(headingHeight, { toValue: 0, duration: 220, useNativeDriver: false }),
      Animated.timing(headingOpacity, { toValue: 0, duration: 110, useNativeDriver: false }),
    ]).start();
  }, [logoHeight, logoOpacity, headingHeight, headingOpacity]);

  const expand = useCallback(() => {
    Animated.parallel([
      Animated.timing(logoHeight,    { toValue: LOGO_MAX_HEIGHT,    duration: 240, useNativeDriver: false }),
      Animated.timing(logoOpacity,   { toValue: 1, duration: 240, useNativeDriver: false }),
      Animated.timing(headingHeight, { toValue: HEADING_MAX_HEIGHT, duration: 240, useNativeDriver: false }),
      Animated.timing(headingOpacity, { toValue: 1, duration: 240, useNativeDriver: false }),
    ]).start();
  }, [logoHeight, logoOpacity, headingHeight, headingOpacity]);

  return {
    collapse,
    expand,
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
    // Collapse — maxHeight goes to 0, space is physically removed; when
    // open the content self-sizes below the cap (no clipping).
    logoCollapseStyle: {
      maxHeight: logoHeight,
      opacity: logoOpacity,
    },
    headingCollapseStyle: {
      maxHeight: headingHeight,
      opacity: headingOpacity,
    },
  };
}