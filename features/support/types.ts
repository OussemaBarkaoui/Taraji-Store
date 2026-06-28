/** A single chat bubble. `admin` = a human support agent's reply. */
export type SupportSender = "user" | "bot" | "admin";

export type SupportMessage = {
  /** Local id for list keys. */
  id: string;
  sender: SupportSender;
  text: string;
};

/** Request body for POST /support/chat. */
export type SupportChatInput = {
  message: string;
  lang: "en" | "fr";
  conversationId?: string;
};

/** Response from POST /support/chat. */
export type SupportChatResponse = {
  conversationId: string;
  reply: string;
  /** Non-null once the bot escalated and opened a support ticket. */
  ticketId: string | null;
};

/** A server message (bot conversation or ticket thread). */
export type ServerMessage = {
  sender: SupportSender;
  text: string;
  createdAt?: string;
};

/** GET /support/conversation — the bot thread. */
export type ConversationView = {
  conversationId: string | null;
  ticketId: string | null;
  messages: ServerMessage[];
};

/** GET /support/tickets/:id — the human-handoff thread. */
export type TicketView = {
  _id: string;
  status: "open" | "assigned" | "resolved";
  category: string;
  summary: string;
  messages: ServerMessage[];
  assignedAdmin: string | null;
};

/** Locally-persisted pointer so the chat resumes across reopens/restarts. */
export type SupportThread = {
  conversationId?: string;
  ticketId?: string;
};
