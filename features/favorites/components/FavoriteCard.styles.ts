import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const FavoriteCardStyles = StyleSheet.create({
  favoriteItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: scale(16),
    marginBottom: verticalScale(12),
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f0f0f0",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },

  itemImage: {
    width: scale(100),
    height: scale(100),
    backgroundColor: "#f5f5f5",
  },

  itemDetails: {
    flex: 1,
    padding: scale(12),
    justifyContent: "space-between",
  },

  itemTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: verticalScale(8),
  },

  itemTitleWrap: {
    flex: 1,
    marginRight: scale(8),
  },

  itemTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: verticalScale(3),
  },

  stockLabel: {
    fontSize: scale(10),
    fontWeight: "600",
    color: "#2d8a3e",
    marginTop: verticalScale(2),
  },

  itemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemPrice: {
    fontSize: scale(16),
    fontWeight: "800",
    color: "#f9b418",
  },

  itemCurrency: {
    fontSize: scale(11),
    fontWeight: "600",
    color: "#f9b418",
  },

  addToCartBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9b418",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderRadius: scale(8),
    gap: scale(4),
  },

  addToCartText: {
    fontSize: scale(11),
    fontWeight: "700",
    color: "#9b1917",
  },
});