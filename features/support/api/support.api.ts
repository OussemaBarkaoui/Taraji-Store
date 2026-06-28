import { apiClient } from "@/features/auth/api/client";
import type {
  ConversationView,
  SupportChatInput,
  SupportChatResponse,
  TicketView,
} from "../types";

/**
 * Support endpoints. All require auth — the backend scopes every conversation
 * and ticket to the authenticated user. `_skipErrorToast` so the chat screen
 * can render failures inline instead of via a global toast.
 */
const noToast = { _skipErrorToast: true } as any;

export const supportApi = {
  /** Send a message to the bot. Returns its reply (+ ticketId once escalated). */
  chat: async (input: SupportChatInput): Promise<SupportChatResponse> => {
    const { data } = await apiClient.post<SupportChatResponse>(
      "/support/chat",
      input,
      noToast,
    );
    return data;
  },

  /** Rehydrate the bot thread. Omit id → the user's most recent conversation. */
  getConversation: async (
    conversationId?: string,
  ): Promise<ConversationView> => {
    const { data } = await apiClient.get<ConversationView>(
      "/support/conversation",
      { params: conversationId ? { conversationId } : {}, ...noToast },
    );
    return data;
  },

  /** Read a ticket thread (includes admin replies). Polled in ticket mode. */
  getTicket: async (id: string): Promise<TicketView> => {
    const { data } = await apiClient.get<TicketView>(
      `/support/tickets/${id}`,
      noToast,
    );
    return data;
  },

  /** Reply into the ticket thread once a human is handling it. */
  replyToTicket: async (id: string, text: string): Promise<TicketView> => {
    const { data } = await apiClient.post<TicketView>(
      `/support/tickets/${id}/messages`,
      { text },
      noToast,
    );
    return data;
  },
};
