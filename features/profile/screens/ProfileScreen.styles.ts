import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const profileScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    paddingBottom: verticalScale(30),
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(28),
    marginHorizontal: scale(20),
    paddingVertical: verticalScale(14),
    borderRadius: scale(14),
    borderWidth: 1.5,
    borderColor: "#C8102E",
    backgroundColor: "rgba(200,16,46,0.04)",
    gap: scale(8),
  },
  logoutText: {
    fontSize: scale(15),
    fontWeight: "700",
    color: "#C8102E",
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(14),
    marginHorizontal: scale(20),
    paddingVertical: verticalScale(12),
    gap: scale(6),
  },
  deleteText: {
    fontSize: scale(13),
    fontWeight: "500",
    color: "#999",
    textDecorationLine: "underline",
  },
  bottomSpacer: {
    height: verticalScale(100),
  },
});
