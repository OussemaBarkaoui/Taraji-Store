import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { scale } from "@/shared/utils/responsive";
import { GOLD } from "@/shared/constants/Colors";
import { useLanguage } from "@/shared/i18n/languageStore";
import { useAuthStore } from "@/features/auth/store/authStore";
import { supportApi } from "@/features/support/api/support.api";
import { threadStore } from "@/features/support/lib/threadStore";
import { setSupportChatVisible } from "@/features/support/lib/presence";
import type {
  ServerMessage,
  SupportMessage,
} from "@/features/support/types";
import { supportChatStyles as s } from "../screens/SupportChatScreen.styles";

let idSeq = 0;
const nextId = () => `m-${Date.now()}-${idSeq++}`;

// Server threads are append-only and ordered, so the index is a stable key.
// (Regenerating ids every poll would remount the whole list and flicker.)
const toMessages = (server: ServerMessage[]): SupportMessage[] =>
  server.map((m, i) => ({ id: `s-${i}`, sender: m.sender, text: m.text }));

// How often we re-read the ticket thread for new admin replies (ms).
const POLL_INTERVAL = 4000;

type Mode = "bot" | "ticket";

type Props = {
  /** Dismiss handler — `router.back()` on the screen, close the modal in the popup. */
  onClose: () => void;
  /** Header dismiss icon — "chevron-back" for the screen, "chevron-down" for the sheet. */
  closeIcon?: keyof typeof Ionicons.glyphMap;
  /** Bottom-sheet variant (smaller header top padding). */
  sheet?: boolean;
  /** Whether the panel is visible/active — gates polling (popup closed → stop). */
  active?: boolean;
};

/**
 * Support chat shared by the full screen and the floating popup.
 *
 * Two modes:
 *  - **bot**: talking to the assistant (`POST /support/chat`).
 *  - **ticket**: a human is handling it (after escalation). Sends go to the
 *    ticket thread and we poll it for the agent's replies.
 *
 * The active thread pointer is persisted per user so the chat resumes across
 * reopens, tab changes, and app restarts.
 */
export default function SupportChatPanel({
  onClose,
  closeIcon = "chevron-back",
  sheet = false,
  active = true,
}: Props) {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const userId = useAuthStore(
    (st) => (st.user as { _id?: string; id?: string } | null)?._id ??
      (st.user as { _id?: string; id?: string } | null)?.id ??
      "",
  );
  const scrollRef = useRef<ScrollView>(null);

  const [hydrating, setHydrating] = useState(true);
  const [mode, setMode] = useState<Mode>("bot");
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [ticketId, setTicketId] = useState<string | undefined>();
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // The poll must not clobber an in-flight optimistic send.
  const sendingRef = useRef(false);
  sendingRef.current = sending;

  const persist = useCallback(
    (next: { conversationId?: string; ticketId?: string }) => {
      if (!userId) return;
      threadStore.set(userId, {
        conversationId: next.conversationId,
        ticketId: next.ticketId,
      });
    },
    [userId],
  );

  // Ticket closed by an admin → wipe the thread back to an empty bot chat and
  // forget the pointer so we don't re-resume the resolved ticket on reopen.
  const resetToFresh = useCallback(() => {
    setMode("bot");
    setTicketId(undefined);
    setConversationId(undefined);
    setMessages([]);
    if (userId) threadStore.set(userId, {});
  }, [userId]);

  // Mark the chat as on-screen so agent-reply pushes don't banner over it.
  useEffect(() => {
    setSupportChatVisible(active);
    return () => setSupportChatVisible(false);
  }, [active]);

  // ── Hydrate on mount ──────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    const enterTicket = (id: string, server: ServerMessage[]) => {
      if (cancelled) return;
      setMode("ticket");
      setTicketId(id);
      setMessages(toMessages(server));
    };

    const hydrate = async () => {
      setHydrating(true);
      try {
        const stored = userId ? await threadStore.get(userId) : {};

        // Prefer a stored ticket (human handoff in progress).
        if (stored.ticketId) {
          try {
            const ticket = await supportApi.getTicket(stored.ticketId);
            if (cancelled) return;
            if (ticket.status !== "resolved") {
              enterTicket(ticket._id, ticket.messages);
              persist({
                conversationId: stored.conversationId,
                ticketId: ticket._id,
              });
              return;
            }
            // Admin closed it → start fresh, forget the pointer.
            if (userId) await threadStore.set(userId, {});
            return;
          } catch {
            /* ticket gone — fall through to conversation */
          }
        }

        // Otherwise load the bot conversation (by id, else most recent).
        const conv = await supportApi.getConversation(stored.conversationId);
        if (cancelled) return;

        if (conv.ticketId) {
          // Conversation escalated — resume in ticket mode unless it's resolved.
          try {
            const ticket = await supportApi.getTicket(conv.ticketId);
            if (cancelled) return;
            if (ticket.status !== "resolved") {
              enterTicket(ticket._id, ticket.messages);
              persist({
                conversationId: conv.conversationId ?? undefined,
                ticketId: ticket._id,
              });
              return;
            }
            // Resolved → fresh empty chat; ignore the closed conversation.
            if (userId) await threadStore.set(userId, {});
            return;
          } catch {
            /* fall through to bot view */
          }
        }

        if (conv.conversationId) {
          setMode("bot");
          setConversationId(conv.conversationId);
          setMessages(toMessages(conv.messages));
          persist({ conversationId: conv.conversationId });
        }
      } catch {
        /* no resumable thread — start fresh (greeting only) */
      } finally {
        if (!cancelled) setHydrating(false);
      }
    };

    hydrate();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // ── Poll the ticket thread for admin replies ──────────────────
  useEffect(() => {
    if (mode !== "ticket" || !ticketId || !active) return;
    let cancelled = false;

    const tick = async () => {
      if (sendingRef.current) return; // don't fight an in-flight send
      try {
        const ticket = await supportApi.getTicket(ticketId);
        if (cancelled) return;
        if (ticket.status === "resolved") {
          // Admin closed the ticket → empty the conversation.
          resetToFresh();
          return;
        }
        setMessages(toMessages(ticket.messages));
      } catch {
        /* transient — try again next interval */
      }
    };

    tick(); // refresh immediately on open / mode change
    const iv = setInterval(tick, POLL_INTERVAL);
    return () => {
      cancelled = true;
      clearInterval(iv);
    };
  }, [mode, ticketId, active, resetToFresh]);

  // ── Auto-scroll only when a new message arrives (not on every poll
  // replace) so a user reading earlier messages isn't yanked down. ─────
  const prevLenRef = useRef(0);
  useEffect(() => {
    if (messages.length > prevLenRef.current || sending) {
      requestAnimationFrame(() =>
        scrollRef.current?.scrollToEnd({ animated: true }),
      );
    }
    prevLenRef.current = messages.length;
  }, [messages, sending]);

  const append = (msg: Omit<SupportMessage, "id">) =>
    setMessages((prev) => [...prev, { id: nextId(), ...msg }]);

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    append({ sender: "user", text });
    setSending(true);

    try {
      if (mode === "ticket" && ticketId) {
        const ticket = await supportApi.replyToTicket(ticketId, text);
        setMessages(toMessages(ticket.messages));
      } else {
        const res = await supportApi.chat({ message: text, lang, conversationId });
        setConversationId(res.conversationId);
        append({ sender: "bot", text: res.reply });

        if (res.ticketId) {
          // Escalation → hand off to a human. Switch to ticket mode and load
          // the authoritative ticket thread (seed + handoff reply).
          setMode("ticket");
          setTicketId(res.ticketId);
          persist({
            conversationId: res.conversationId,
            ticketId: res.ticketId,
          });
          try {
            const ticket = await supportApi.getTicket(res.ticketId);
            setMessages(toMessages(ticket.messages));
          } catch {
            /* keep local messages — poll will reconcile */
          }
        } else {
          persist({ conversationId: res.conversationId });
        }
      }
    } catch {
      append({ sender: "bot", text: t("support.errorBubble") });
    } finally {
      setSending(false);
    }
  };

  const canSend = input.trim().length > 0 && !sending;
  const showTyping = sending && mode === "bot";
  // Once a human has replied, drop the "an agent will follow up" notice.
  const hasAdminReply = messages.some((m) => m.sender === "admin");

  return (
    <View style={s.screen}>
      {/* ── Header ── */}
      <View style={[s.header, sheet && s.headerSheet]}>
        <TouchableOpacity style={s.backButton} onPress={onClose}>
          <Ionicons name={closeIcon} size={scale(20)} color="#fff" />
        </TouchableOpacity>
        <View>
          <Text style={s.headerTitle}>{t("support.title")}</Text>
          <Text style={s.headerSubtitle}>{t("support.subtitle")}</Text>
        </View>
        <View style={s.headerAvatar}>
          <Ionicons name="chatbubbles" size={scale(20)} color={GOLD} />
        </View>
      </View>

      {hydrating ? (
        <View style={s.centered}>
          <ActivityIndicator size="large" color="#9b1917" />
        </View>
      ) : (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          // Inside the popup (a Modal), Android doesn't auto-resize for the
          // keyboard, so "padding" (driven by keyboard events) is needed to
          // lift the composer. On the full screen, Android relies on the
          // window resize instead.
          behavior={
            Platform.OS === "ios" ? "padding" : sheet ? "padding" : undefined
          }
          keyboardVerticalOffset={0}
        >
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={s.list}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Static greeting always on top */}
            <View style={[s.bubble, s.bubbleBot]}>
              <Text style={[s.bubbleText, s.bubbleTextBot]}>
                {t("support.greeting")}
              </Text>
            </View>

            {messages.map((m) => {
              const isUser = m.sender === "user";
              const isAdmin = m.sender === "admin";
              return (
                <View
                  key={m.id}
                  style={[
                    s.bubble,
                    isUser
                      ? s.bubbleUser
                      : isAdmin
                        ? s.bubbleAdmin
                        : s.bubbleBot,
                  ]}
                >
                  {isAdmin && <Text style={s.adminLabel}>{t("support.agent")}</Text>}
                  <Text
                    style={[
                      s.bubbleText,
                      isUser ? s.bubbleTextUser : s.bubbleTextBot,
                    ]}
                  >
                    {m.text}
                  </Text>
                </View>
              );
            })}

            {showTyping && (
              <View style={[s.bubble, s.bubbleBot, s.typingBubble]}>
                <ActivityIndicator size="small" color="#999" />
                <Text style={s.typingText}>{t("support.typing")}</Text>
              </View>
            )}

            {mode === "ticket" && !hasAdminReply && (
              <View style={s.ticketBanner}>
                <Ionicons name="ticket-outline" size={scale(16)} color="#8a6d00" />
                <Text style={s.ticketBannerText}>{t("support.ticketBanner")}</Text>
              </View>
            )}
          </ScrollView>

          {/* ── Composer ── */}
          <View style={s.composer}>
            <TextInput
              style={s.input}
              value={input}
              onChangeText={setInput}
              placeholder={t("support.placeholder")}
              placeholderTextColor="#999"
              multiline
              onSubmitEditing={send}
              blurOnSubmit={false}
            />
            <TouchableOpacity
              style={[s.sendButton, !canSend && s.sendButtonDisabled]}
              onPress={send}
              disabled={!canSend}
              activeOpacity={0.85}
            >
              <Ionicons
                name="send"
                size={scale(18)}
                color={canSend ? "#1a1a1a" : "#aaa"}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
