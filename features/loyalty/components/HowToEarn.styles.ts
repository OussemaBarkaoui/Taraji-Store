import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";

export const howToEarnStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: scale(24),
  },
  card: {
    width: "100%",
    maxWidth: scale(360),
    backgroundColor: "#0b0b0b",
    borderRadius: scale(20),
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
    borderWidth: 1,
    borderColor: "rgba(251,191,36,0.22)",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    paddingBottom: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  iconBadge: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(251,191,36,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    fontSize: scale(15),
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.3,
  },
  list: {
    paddingTop: verticalScale(6),
  },
  rule: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: scale(12),
    paddingVertical: verticalScale(11),
  },
  ruleLast: {
    paddingBottom: verticalScale(8),
  },
  ruleIcon: {
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    backgroundColor: "rgba(251,191,36,0.10)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(1),
  },
  ruleTitle: {
    fontSize: scale(13),
    fontWeight: "700",
    color: "#fff",
  },
  ruleDetail: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.6)",
    marginTop: verticalScale(2),
    lineHeight: scale(15),
  },
  gotItBtn: {
    marginTop: verticalScale(14),
    backgroundColor: "#FBBF24",
    borderRadius: scale(12),
    paddingVertical: verticalScale(12),
    alignItems: "center",
  },
  gotItText: {
    fontSize: scale(13),
    fontWeight: "800",
    color: "#0b0b0b",
    letterSpacing: 1.2,
  },
});
