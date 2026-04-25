import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { BG, BLACK, DARK_RED, GOLD } from "@/shared/constants/Colors";

export const editProfileStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG,
  },

  // Hero (header + avatar)
  heroSection: {
    backgroundColor: BLACK,
    paddingTop: verticalScale(55),
    paddingBottom: verticalScale(28),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(28),
    borderBottomRightRadius: scale(28),
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
    width: "100%",
    marginBottom: verticalScale(22),
  },
  backButton: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(19),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: scale(18),
    fontWeight: "700",
    color: "#fff",
  },
  headerSave: {
    fontSize: scale(14),
    fontWeight: "700",
    color: GOLD,
  },

  // Avatar
  avatarSection: {
    alignItems: "center",
  },
  avatarRing: {
    position: "relative",
    padding: scale(4),
    borderRadius: scale(56),
    borderWidth: 2,
    borderColor: "rgba(249,180,24,0.3)",
    borderStyle: "dashed",
    marginBottom: verticalScale(12),
  },
  avatar: {
    width: scale(96),
    height: scale(96),
    borderRadius: scale(48),
  },
  avatarPlaceholder: {
    width: scale(96),
    height: scale(96),
    borderRadius: scale(48),
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontSize: scale(34),
    fontWeight: "800",
    color: DARK_RED,
  },
  cameraBtn: {
    position: "absolute",
    bottom: scale(2),
    right: scale(2),
    width: scale(32),
    height: scale(32),
    borderRadius: scale(16),
    backgroundColor: DARK_RED,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: BLACK,
  },
  avatarName: {
    fontSize: scale(18),
    fontWeight: "700",
    color: "#fff",
    marginBottom: verticalScale(2),
  },
  avatarHint: {
    fontSize: scale(11),
    color: "rgba(255,255,255,0.4)",
    fontWeight: "500",
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(22),
    paddingBottom: verticalScale(40),
  },

  // Card
  card: {
    backgroundColor: "#fff",
    borderRadius: scale(18),
    padding: scale(18),
    marginBottom: verticalScale(16),
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    marginBottom: verticalScale(16),
    paddingBottom: verticalScale(12),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  cardTitle: {
    fontSize: scale(14),
    fontWeight: "700",
    color: "#1a1a1a",
  },

  // Fields
  nameRow: {
    flexDirection: "row",
    gap: scale(12),
  },
  field: {
    marginBottom: verticalScale(14),
  },
  label: {
    fontSize: scale(11),
    fontWeight: "600",
    color: "#999",
    marginBottom: verticalScale(6),
    marginLeft: scale(2),
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: scale(12),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
    gap: scale(10),
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputWrapFocused: {
    borderColor: GOLD,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    fontSize: scale(14),
    fontWeight: "500",
    color: BLACK,
    paddingVertical: 0,
  },

  // Save Button
  saveButton: {
    marginTop: verticalScale(8),
    backgroundColor: BLACK,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(8),
    paddingVertical: verticalScale(16),
    borderRadius: scale(16),
    elevation: 4,
    shadowColor: DARK_RED,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  saveButtonText: {
    fontSize: scale(15),
    fontWeight: "700",
    color: GOLD,
  },

  // Password strength meter
  strengthRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(8),
    gap: scale(8),
  },
  strengthBars: {
    flex: 1,
    flexDirection: "row",
    gap: scale(4),
  },
  strengthBar: {
    flex: 1,
    height: verticalScale(4),
    borderRadius: scale(2),
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  strengthLabel: {
    fontSize: scale(11),
    fontWeight: "600",
    minWidth: scale(48),
    textAlign: "right",
  },
});
