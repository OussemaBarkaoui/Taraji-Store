import { useEffect, useRef } from "react";
import { AppState, Platform } from "react-native";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/store/authStore";
import { queryClient } from "@/features/auth/api";
import { isSupportChatVisible } from "@/features/support/lib/presence";
import { supportApi } from "@/features/support/api/support.api";
import { pushTokensApi } from "./api/pushTokens.api";
import { useNotificationsInbox } from "./store/notificationsInbox";

/** Interactive category that carries the inline "Reply" action for support. */
const SUPPORT_REPLY_CATEGORY = "support_reply";

/**
 * Show notifications while the app is in the foreground (otherwise the OS
 * suppresses them when the app is visible). Module-level so it's set once.
 *
 * Exception: an agent-reply push for a chat the user is *currently looking at*
 * is suppressed (no banner / sound) — they already see the message via polling,
 * so a banner would be redundant. It still lands in the inbox.
 */
Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    const data = (notification.request.content.data ?? {}) as PushData;
    const suppress = data.type === "support" && isSupportChatVisible();
    return {
      shouldShowBanner: !suppress,
      shouldShowList: true,
      shouldPlaySound: !suppress,
      shouldSetBadge: true,
    };
  },
});

/** Shape of `data` we ship with every push from the backend. */
type PushData = {
  type?:
    | "abandoned-cart"
    | "promo"
    | "order-update"
    | "event"
    | "loyalty"
    | "support";
  /** For type=promo (new collection), slug of the collection to open. */
  collectionSlug?: string;
  /** For type=order-update, the order id to open. */
  orderId?: string;
  /** For type=event, slug of the event to open. */
  eventSlug?: string;
  /** For type=loyalty, points awarded (display only). */
  points?: number;
  /** For type=support, the ticket the agent replied on. */
  ticketId?: string;
};

/**
 * Mount once in the root layout. When the user is logged in:
 *   1. Requests notification permission (no-op if already granted/denied).
 *   2. Fetches the Expo push token (FCM under the hood on Android).
 *   3. Registers it with the backend so the server can target this device.
 *   4. Listens for taps and deep-links into the right screen.
 *
 * Gracefully no-ops on the simulator, on web, or when the user is logged
 * out. The backend endpoint can also 404 without breaking anything —
 * we swallow registration failures (best-effort).
 */
export function usePushNotifications() {
  const router = useRouter();
  const { t } = useTranslation();
  const accessToken = useAuthStore((s) => s.accessToken);
  // Remember the last registered token so we can DELETE it on logout.
  const registeredRef = useRef<string | null>(null);

  // ── Register the inline-reply notification category ─────────────
  // Lets the customer reply to a support agent straight from the
  // notification (when the app process is alive). Re-registered on language
  // change so the button/placeholder follow the current locale.
  useEffect(() => {
    Notifications.setNotificationCategoryAsync(SUPPORT_REPLY_CATEGORY, [
      {
        identifier: "reply",
        buttonTitle: t("support.replyAction"),
        textInput: {
          submitButtonTitle: t("support.send"),
          placeholder: t("support.placeholder"),
        },
        options: { opensAppToForeground: false },
      },
    ]).catch(() => {
      /* best-effort — falls back to tap-to-open */
    });
  }, [t]);

  // ── Permission + token registration ────────────────────────────
  useEffect(() => {
    if (!accessToken) {
      // User logged out — best-effort unregister so they stop receiving pushes.
      if (registeredRef.current) {
        pushTokensApi.unregister(registeredRef.current).catch(() => {});
        registeredRef.current = null;
      }
      return;
    }

    // Push only works on real devices. Skip emulators / web.
    if (!Device.isDevice) return;
    if (Platform.OS === "web") return;

    let cancelled = false;

    (async () => {
      try {
        // Android requires a notification channel to actually show a banner.
        if (Platform.OS === "android") {
          // HIGH so pushes show a heads-up banner, not just a tray entry.
          await Notifications.setNotificationChannelAsync("default", {
            name: "Default",
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "#9b1917",
          });
        }

        const settings = await Notifications.getPermissionsAsync();
        let granted =
          settings.granted ||
          settings.ios?.status ===
            Notifications.IosAuthorizationStatus.PROVISIONAL;

        if (!granted) {
          const req = await Notifications.requestPermissionsAsync();
          granted = req.granted;
        }
        if (!granted || cancelled) return;

        const projectId =
          (Constants.expoConfig?.extra as any)?.eas?.projectId ??
          (Constants.easConfig as any)?.projectId;

        const { data: token } = await Notifications.getExpoPushTokenAsync(
          projectId ? { projectId } : undefined,
        );
        if (cancelled || !token) return;

        if (__DEV__) console.log("[push] expo push token:", token);

        await pushTokensApi.register(
          token,
          Platform.OS === "ios" ? "ios" : "android",
        );
        registeredRef.current = token;
      } catch (err) {
        // Permission denied, no Google Play Services, network blip — all
        // best-effort. Don't surface to the user.
        if (__DEV__) console.warn("[push] register failed:", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [accessToken]);

  // ── Inbox capture ──────────────────────────────────────────────
  // Record every push the device receives so the bell-icon Notifications
  // screen can list it. Dedupe is by request identifier inside the store.
  useEffect(() => {
    const sub = Notifications.addNotificationReceivedListener((notification) => {
      recordToInbox(notification, false);
      // An event push means the events list just changed server-side (a new
      // match window opened) — refetch so the home banner can appear right
      // away even if the cached list predates the event.
      const data = (notification.request.content.data ?? {}) as PushData;
      if (data.type === "event") {
        queryClient.invalidateQueries({ queryKey: ["events"] });
      }
    });
    return () => sub.remove();
  }, []);

  // The receive listener only fires in the foreground. Pushes that arrived
  // while the app was backgrounded/killed sit in the OS tray — sync them into
  // the inbox on launch and whenever the app returns to the foreground.
  useEffect(() => {
    const syncTray = () => {
      Notifications.getPresentedNotificationsAsync()
        .then((presented) => {
          // Capture into the inbox, then clear from the OS tray so a later
          // foreground sync can't re-add one the user already deleted in-app.
          presented.forEach((n) => recordToInbox(n, false, { dismiss: true }));
        })
        .catch(() => {});
    };

    syncTray(); // initial launch

    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") syncTray();
    });
    return () => sub.remove();
  }, []);

  // ── Tap-to-open routing ────────────────────────────────────────
  useEffect(() => {
    // If the user opened the app *by tapping* a notification while it was
    // killed, the OS hands us the response here.
    Notifications.getLastNotificationResponseAsync().then((res) => {
      if (res) {
        recordToInbox(res.notification, true);
        // App was launched by the reply action while killed → send on launch.
        if (trySendInlineReply(res)) return;
        handleTap(res, router);
      }
    });

    const sub = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        recordToInbox(response.notification, true);
        // Inline reply from the notification → send it, don't open the app.
        if (trySendInlineReply(response)) return;
        handleTap(response, router);
      },
    );
    return () => sub.remove();
  }, [router]);
}

/**
 * The backend may serialize the user id as `_id` (raw Mongo) or `id`
 * (transformed) — accept either so inbox scoping never silently breaks.
 */
export function authUserId(): string {
  const user = useAuthStore.getState().user as
    | ({ _id?: string; id?: string } & object)
    | null;
  return user?._id ?? user?.id ?? "";
}

/**
 * Save a notification into the device inbox. Tapped notifications are stored
 * as already-read (the user has seen them); foreground receives start unread.
 *
 * Launch-time paths (killed-app tap, tray sync) can run before the persisted
 * session has rehydrated — in that case, wait for hydration before recording
 * instead of silently dropping the notification.
 */
function recordToInbox(
  notification: Notifications.Notification,
  read: boolean,
  options?: { dismiss?: boolean },
) {
  const record = () => {
    const userId = authUserId();
    if (!userId) {
      if (__DEV__)
        console.warn(
          "[inbox] dropped notification — no user id on auth store user",
        );
      return;
    }
    const { request } = notification;
    const inbox = useNotificationsInbox.getState();
    inbox.add({
      id: request.identifier,
      userId,
      title: request.content.title ?? "Taraji Store",
      body: request.content.body ?? "",
      data: (request.content.data ?? {}) as Record<string, unknown>,
      receivedAt: new Date(notification.date ?? Date.now()).toISOString(),
      read,
    });
    // `add` dedupes by id without touching `read`; if this came from a tap,
    // explicitly mark it read so an already-stored unread entry updates too.
    if (read) inbox.markRead(request.identifier);
    if (options?.dismiss) {
      Notifications.dismissNotificationAsync(request.identifier).catch(() => {});
    }
  };

  if (useAuthStore.persist.hasHydrated()) {
    record();
    return;
  }
  const unsub = useAuthStore.persist.onFinishHydration(() => {
    unsub();
    record();
  });
}

/**
 * If this response is an inline "Reply" submission on a support notification,
 * post the typed text to the ticket and return true (so we don't also open
 * the app). Best-effort: waits for the persisted session to hydrate (the
 * killed-app launch path can run before auth is ready), then fires the reply.
 * Returns false for normal taps / missing data so the caller routes as usual.
 */
function trySendInlineReply(
  response: Notifications.NotificationResponse,
): boolean {
  if (response.actionIdentifier !== "reply") return false;
  const userText = ((response as any).userText ?? "").trim();
  const data = (response.notification.request.content.data ?? {}) as PushData;
  if (!userText || data.type !== "support" || !data.ticketId) return false;

  const ticketId = data.ticketId;

  // Clear Android's "Direct Reply" progress spinner — it keeps spinning until
  // the notification is dismissed/updated, even though the reply already sent.
  Notifications.dismissNotificationAsync(
    response.notification.request.identifier,
  ).catch(() => {});

  const send = () => {
    supportApi.replyToTicket(ticketId, userText).catch(() => {
      /* best-effort — the message simply isn't sent if offline/expired */
    });
  };

  if (useAuthStore.persist.hasHydrated()) {
    send();
  } else {
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      unsub();
      send();
    });
  }
  return true;
}

function handleTap(
  response: Notifications.NotificationResponse,
  router: ReturnType<typeof useRouter>,
) {
  const data = (response.notification.request.content.data ?? {}) as PushData;

  switch (data.type) {
    case "abandoned-cart":
      router.push("/(tabs)/cart");
      return;
    case "order-update":
      if (data.orderId) {
        router.push({ pathname: "/order/[id]", params: { id: data.orderId } });
      } else {
        router.push("/orders");
      }
      return;
    case "promo":
      if (data.collectionSlug) {
        router.push({
          pathname: "/collection/[name]",
          params: { name: data.collectionSlug },
        });
      } else {
        router.push("/(tabs)/home");
      }
      return;
    case "event":
      if (data.eventSlug) {
        router.push({
          pathname: "/event/[slug]",
          params: { slug: data.eventSlug },
        });
      } else {
        router.push("/(tabs)/home");
      }
      return;
    case "loyalty":
      // Points earned (e.g. after an order is delivered) → the Orders hub's
      // Rewards tab, where the balance + points history live.
      router.push({ pathname: "/(tabs)/order", params: { tab: "rewards" } });
      return;
    case "support":
      // Open the support chat; it rehydrates the active ticket and shows
      // the agent's reply.
      router.push("/support");
      return;
    default:
      // Unknown / generic push — open the app to home.
      router.push("/(tabs)/home");
  }
}
