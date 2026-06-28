import { useMutation } from "@tanstack/react-query";
import { supportApi } from "../api/support.api";
import type { SupportChatInput, SupportChatResponse } from "../types";

/**
 * Send a message to the support bot. Single round-trip mutation — the screen
 * owns the message list and conversationId, so there's no query cache to keep
 * in sync. No retry: the user can just resend, and a silent retry could
 * double-post to the conversation.
 */
export const useSupportChat = () =>
  useMutation<SupportChatResponse, unknown, SupportChatInput>({
    mutationFn: (input) => supportApi.chat(input),
    retry: false,
  });
