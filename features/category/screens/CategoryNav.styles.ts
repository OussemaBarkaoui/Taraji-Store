import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const categoryNavStyles = StyleSheet.create({
  // Top-level pill row — sits just below the header
  topRailWrap: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },
  topRail: {
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
    gap: scale(8),
  },
  topPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(9),
    borderRadius: scale(20),
    borderWidth: 1.5,
    borderColor: "rgba(0,0,0,0.08)",
    backgroundColor: "#fff",
  },
  topPillText: {
    fontSize: scale(13),
    fontWeight: "600",
    color: "#333",
  },
  topPillTextActive: {
    color: "#fff",
    fontWeight: "700",
  },

  // Subcategory chip row — pinned-height pills
  subRail: {
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
    gap: scale(8),
    alignItems: "center",
  },
  subChip: {
    height: verticalScale(32),
    paddingHorizontal: scale(14),
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  subChipText: {
    fontSize: scale(12),
    color: "#666",
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});
