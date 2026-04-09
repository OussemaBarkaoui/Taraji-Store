import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const profileStatsStyles = StyleSheet.create({
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: scale(20),
    marginTop: verticalScale(-18),
    borderRadius: scale(16),
    paddingVertical: verticalScale(16),
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    position: "relative",
  },
  statValue: {
    fontSize: scale(18),
    fontWeight: "800",
    color: "#111",
    marginBottom: verticalScale(2),
  },
  statLabel: {
    fontSize: scale(11),
    color: "#888",
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statDivider: {
    position: "absolute",
    right: 0,
    top: "15%",
    height: "70%",
    width: 1,
    backgroundColor: "#eee",
  },
});
