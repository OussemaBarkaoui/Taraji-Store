import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const profileMenuStyles = StyleSheet.create({
  menuSection: {
    marginTop: verticalScale(20),
    paddingHorizontal: scale(20),
  },
  sectionTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: verticalScale(8),
    marginLeft: scale(4),
  },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: scale(16),
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(16),
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
  },
  menuIconContainer: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    backgroundColor: "rgba(249,180,24,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  menuTextContainer: {
    flex: 1,
  },
  menuLabel: {
    fontSize: scale(15),
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: verticalScale(1),
  },
  menuSubtitle: {
    fontSize: scale(12),
    color: "#aaa",
  },
});
