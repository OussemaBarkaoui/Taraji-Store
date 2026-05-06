import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const distanceToNextStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    backgroundColor: "rgba(46,204,113,0.08)",
    borderColor: "rgba(46,204,113,0.25)",
    borderWidth: 1,
    borderRadius: scale(12),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(12),
    marginTop: verticalScale(10),
    marginBottom: verticalScale(4),
  },
  iconWrap: {
    width: scale(26),
    height: scale(26),
    borderRadius: scale(13),
    backgroundColor: "rgba(46,204,113,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    flex: 1,
    fontSize: scale(12),
    color: "rgba(0,0,0,0.78)",
    lineHeight: scale(17),
  },
  points: {
    fontWeight: "800",
    color: "#2e7d32",
  },
  name: {
    fontWeight: "700",
    color: "#1a1a1a",
  },
});
