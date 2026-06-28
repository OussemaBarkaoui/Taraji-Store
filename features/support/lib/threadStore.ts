import AsyncStorage from "@react-native-async-storage/async-storage";
import type { SupportThread } from "../types";

/**
 * Per-user persistence of the active support thread pointer
 * ({ conversationId, ticketId }) so the chat resumes after the popup closes,
 * the app restarts, or the tab changes. Keyed by userId so two accounts on
 * one device don't cross-read each other's thread.
 */
const key = (userId: string) => `support:thread:${userId}`;

export const threadStore = {
  async get(userId: string): Promise<SupportThread> {
    try {
      const raw = await AsyncStorage.getItem(key(userId));
      return raw ? (JSON.parse(raw) as SupportThread) : {};
    } catch {
      return {};
    }
  },

  async set(userId: string, thread: SupportThread): Promise<void> {
    try {
      await AsyncStorage.setItem(key(userId), JSON.stringify(thread));
    } catch {
      /* non-fatal — chat still works this session, just won't resume */
    }
  },
};
