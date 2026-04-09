import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const FavoritesScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(16),
    backgroundColor: "#111",
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: scale(22),
    fontWeight: "700",
    color: "#fff",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },

  headerBadge: {
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(12),
  },

  headerBadgeText: {
    fontSize: scale(12),
    fontWeight: "700",
    color: "#9b1917",
  },

  cartBtn: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  cartBadge: {
    position: "absolute",
    top: scale(6),
    right: scale(6),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(9),
    backgroundColor: "#f9b418",
    borderWidth: 1.5,
    borderColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },

  cartBadgeText: {
    fontSize: scale(10),
    fontWeight: "700",
    color: "#9b1917",
  },

  scrollArea: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
  },

  emptyScreen: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(40),
  },

  emptyIconWrap: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },

  emptyTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(8),
    textAlign: "center",
  },

  emptySubtitle: {
    fontSize: scale(14),
    color: "#aaa",
    textAlign: "center",
    lineHeight: scale(20),
  },

  bottomSpacer: {
    height: verticalScale(100),
  },
});