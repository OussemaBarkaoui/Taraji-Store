import { Dimensions, Platform } from "react-native";

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

// Read once at import. NB: these helpers are called inside StyleSheet.create
// (module load), so the values are baked at startup and do NOT react to
// rotation/resize — which is fine because the app is portrait-locked
// (app.json "orientation": "portrait", supportsTablet: false). A dimension
// listener here would be dead code that implies responsiveness we don't have.
const screen = Dimensions.get("window");

const horizontalScale = (size: number): number => (screen.width / guidelineBaseWidth) * size;
const verticalScale = (size: number): number => (screen.height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5): number => size + (horizontalScale(size) - size) * factor;
const responsiveFontSize = (size: number): number => moderateScale(size, Platform.OS === "ios" ? 0.45 : 0.5);
const vw = (percentage: number): number => (screen.width * percentage) / 100;
const vh = (screenPercentage: number): number => (screen.height * screenPercentage) / 100;

export { horizontalScale as scale, verticalScale, moderateScale, responsiveFontSize, vw, vh };
