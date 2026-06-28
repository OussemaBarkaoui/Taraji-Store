import { StyleSheet } from "react-native";
import { scale, verticalScale } from "@/shared/utils/responsive";
import { GOLD, DARK_RED } from "@/shared/constants/Colors";

export const supportChatStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },

  // ── Header ──
  header: {
    backgroundColor: "#0f0f0f",
    paddingTop: verticalScale(52),
    paddingBottom: verticalScale(16),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(12),
  },
  backButton: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  // Sheet variant (popup) — no status-bar gap; the modal owns the top inset.
  headerSheet: {
    paddingTop: verticalScale(16),
    borderTopLeftRadius: scale(22),
    borderTopRightRadius: scale(22),
  },
  headerTitle: { fontSize: scale(18), fontWeight: "800", color: "#fff" },
  headerSubtitle: {
    fontSize: scale(11.5),
    color: "rgba(255,255,255,0.6)",
    marginTop: verticalScale(2),
  },
  headerAvatar: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: DARK_RED,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: "auto",
  },

  // ── Message list ──
  list: { padding: scale(16), paddingBottom: verticalScale(20), gap: scale(10) },

  bubble: {
    maxWidth: "82%",
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(14),
    borderRadius: scale(18),
  },
  bubbleUser: {
    alignSelf: "flex-end",
    backgroundColor: "#1a1a1a",
    borderBottomRightRadius: scale(6),
  },
  bubbleBot: {
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    borderBottomLeftRadius: scale(6),
    borderWidth: 1,
    borderColor: "#ececec",
  },
  // Human agent reply — gold-tinted so it reads distinctly from the bot.
  bubbleAdmin: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(249,180,24,0.16)",
    borderBottomLeftRadius: scale(6),
    borderWidth: 1,
    borderColor: "rgba(249,180,24,0.4)",
  },
  adminLabel: {
    fontSize: scale(10),
    fontWeight: "800",
    color: "#8a6d00",
    marginBottom: verticalScale(3),
    letterSpacing: 0.3,
  },
  bubbleText: { fontSize: scale(14), lineHeight: scale(20) },
  bubbleTextUser: { color: "#fff" },
  bubbleTextBot: { color: "#1a1a1a" },

  // Centered states (initial hydrate spinner).
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },

  // Typing indicator (a bot bubble with dots)
  typingBubble: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
  },
  typingText: {
    fontSize: scale(12.5),
    color: "#888",
    fontStyle: "italic",
  },

  // ── Ticket escalation banner ──
  ticketBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
    backgroundColor: "rgba(249,180,24,0.16)",
    borderRadius: scale(14),
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(14),
    marginTop: verticalScale(4),
    alignSelf: "stretch",
  },
  ticketBannerText: {
    flex: 1,
    fontSize: scale(12.5),
    fontWeight: "700",
    color: "#8a6d00",
  },

  // ── Composer ──
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: scale(10),
    paddingHorizontal: scale(14),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(14),
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ececec",
  },
  input: {
    flex: 1,
    maxHeight: verticalScale(110),
    minHeight: verticalScale(42),
    backgroundColor: "#f1f1f1",
    borderRadius: scale(22),
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(10),
    fontSize: scale(14),
    color: "#1a1a1a",
  },
  sendButton: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: { backgroundColor: "#e3e3e3" },
});
