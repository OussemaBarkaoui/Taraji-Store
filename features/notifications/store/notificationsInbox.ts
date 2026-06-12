import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * Device-side notification inbox. Every push the device receives (foreground
 * banner or tap-to-open) is recorded here so the user can review it later
 * from the bell icon. There is no server inbox endpoint — this store is the
 * source of truth, scoped to the device.
 *
 * `userId` scopes entries to the account that was logged in when the push
 * arrived, so a shared device never shows one user's notifications to another.
 */
export type InboxNotification = {
  /** Expo notification request identifier — used to dedupe receive vs tap. */
  id: string;
  userId: string;
  title: string;
  body: string;
  /** The push `data` payload (type, orderId, collectionSlug…). */
  data: Record<string, unknown>;
  receivedAt: string;
  read: boolean;
};

const MAX_ITEMS = 50;

type NotificationsInboxState = {
  notifications: InboxNotification[];
  add: (n: InboxNotification) => void;
  markRead: (id: string) => void;
  markAllRead: (userId: string) => void;
  remove: (id: string) => void;
  clearAll: (userId: string) => void;
};

export const useNotificationsInbox = create<NotificationsInboxState>()(
  persist(
    (set) => ({
      notifications: [],
      add: (n) =>
        set((s) =>
          s.notifications.some((x) => x.id === n.id)
            ? s
            : { notifications: [n, ...s.notifications].slice(0, MAX_ITEMS) },
        ),
      markRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((x) =>
            x.id === id ? { ...x, read: true } : x,
          ),
        })),
      markAllRead: (userId) =>
        set((s) => ({
          notifications: s.notifications.map((x) =>
            x.userId === userId ? { ...x, read: true } : x,
          ),
        })),
      remove: (id) =>
        set((s) => ({
          notifications: s.notifications.filter((x) => x.id !== id),
        })),
      clearAll: (userId) =>
        set((s) => ({
          notifications: s.notifications.filter((x) => x.userId !== userId),
        })),
    }),
    {
      name: "taraji-notifications-inbox",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
