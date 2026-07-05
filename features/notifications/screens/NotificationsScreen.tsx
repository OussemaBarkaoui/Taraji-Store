import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AppState,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Notifications from "expo-notifications";
import { scale } from "@/shared/utils/responsive";
import { useAuthStore } from "@/features/auth/store/authStore";
import { showConfirm } from "@/shared/components/ConfirmDialog";
import {
  useNotificationsInbox,
  type InboxNotification,
} from "../store/notificationsInbox";
import { notificationsStyles as s } from "./NotificationsScreen.styles";

/**
 * Icon + tint + label per push type (same `data.type` values the backend
 * sends). Five styled families: orders, promos, cart reminders, loyalty and
 * match-day announcements — plus a neutral fallback.
 */
const TYPE_VISUALS: Record<
  string,
  {
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    bg: string;
    label: string;
  }
> = {
  "order-update": {
    icon: "cube",
    color: "#9b1917",
    bg: "rgba(155,25,23,0.08)",
    label: "notifications.typeOrder",
  },
  promo: {
    icon: "pricetag",
    color: "#b07c00",
    bg: "rgba(249,180,24,0.16)",
    label: "notifications.typeOffer",
  },
  "abandoned-cart": {
    icon: "cart",
    color: "#2e7d32",
    bg: "rgba(46,125,50,0.10)",
    label: "notifications.typeCart",
  },
  loyalty: {
    icon: "trophy",
    color: "#7b1fa2",
    bg: "rgba(123,31,162,0.08)",
    label: "notifications.typeRewards",
  },
  event: {
    icon: "football",
    color: "#1e57c2",
    bg: "rgba(30,87,194,0.08)",
    label: "notifications.typeMatchDay",
  },
  support: {
    icon: "chatbubbles",
    color: "#b07c00",
    bg: "rgba(249,180,24,0.16)",
    label: "notifications.typeSupport",
  },
};

const DEFAULT_VISUAL = {
  icon: "notifications" as keyof typeof Ionicons.glyphMap,
  color: "#555",
  bg: "#f0f0f0",
  label: "notifications.typeNews",
};

/**
 * Resolve a card's visual. Prefers the backend `data.type`; when it's missing
 * (e.g. the events cron sends untyped reminders), infers a sensible category
 * from the text so the inbox never becomes a wall of identical grey "News"
 * bells. Display-only — deep-link behavior still relies on real `data`.
 */
function resolveVisual(n: InboxNotification) {
  const type = (n.data?.type as string) ?? "";
  if (TYPE_VISUALS[type]) return TYPE_VISUALS[type];

  const text = `${n.title} ${n.body}`.toLowerCase();
  if (/match|derby|kickoff|fixture|stadium|forza|whistle|pre-match/.test(text))
    return TYPE_VISUALS.event;
  if (/sale|discount|% off|deal|offer|promo|drop|collection/.test(text))
    return TYPE_VISUALS.promo;
  if (/point|reward|loyalty|coupon/.test(text)) return TYPE_VISUALS.loyalty;
  if (/order|shipped|delivered|cancel|refund/.test(text))
    return TYPE_VISUALS["order-update"];
  if (/cart|left behind|basket/.test(text)) return TYPE_VISUALS["abandoned-cart"];
  return DEFAULT_VISUAL;
}

function relativeTime(
  iso: string,
  tr: (k: string, o?: Record<string, unknown>) => string,
): string {
  const ms = new Date(iso).getTime();
  if (Number.isNaN(ms)) return "";
  const diffMin = Math.floor((Date.now() - ms) / 60000);
  if (diffMin < 1) return tr("notifications.justNow");
  if (diffMin < 60) return tr("notifications.minAgo", { n: diffMin });
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return tr("notifications.hourAgo", { n: diffH });
  const diffD = Math.floor(diffH / 24);
  if (diffD === 1) return tr("notifications.yesterday");
  if (diffD < 7) return tr("notifications.dayAgo", { n: diffD });
  return new Date(iso).toLocaleDateString();
}

export default function NotificationsScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const userId =
    useAuthStore(
      (st) => (st.user as { _id?: string; id?: string } | null)?._id,
    ) ??
    useAuthStore(
      (st) => (st.user as { _id?: string; id?: string } | null)?.id,
    ) ??
    "";
  const all = useNotificationsInbox((st) => st.notifications);
  const markRead = useNotificationsInbox((st) => st.markRead);
  const markAllRead = useNotificationsInbox((st) => st.markAllRead);
  const remove = useNotificationsInbox((st) => st.remove);
  const clearAll = useNotificationsInbox((st) => st.clearAll);

  const notifications = all.filter((n) => n.userId === userId);
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Surface the OS permission state so a user with notifications turned off
  // isn't left wondering why nothing arrives. Re-checks on foreground (e.g.
  // after they flip it in Settings). Also clears the app-icon badge on view.
  const [permissionGranted, setPermissionGranted] = useState(true);
  useEffect(() => {
    let mounted = true;
    const check = async () => {
      try {
        const settings = await Notifications.getPermissionsAsync();
        const granted =
          settings.granted ||
          settings.ios?.status ===
            Notifications.IosAuthorizationStatus.PROVISIONAL;
        if (mounted) setPermissionGranted(granted);
      } catch {
        /* best-effort */
      }
    };
    check();
    Notifications.setBadgeCountAsync(0).catch(() => {});
    const sub = AppState.addEventListener("change", (st) => {
      if (st === "active") check();
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  // Dev-only: seed sample notifications (one per type) so the screen can be
  // demoed without sending real pushes. Never runs in production builds.
  const add = useNotificationsInbox((st) => st.add);
  useEffect(() => {
    if (!__DEV__ || !userId || notifications.length > 0) return;
    const ago = (mins: number) =>
      new Date(Date.now() - mins * 60000).toISOString();
    const seeds: InboxNotification[] = [
      {
        id: "demo-order",
        userId,
        title: "Your order is on its way! 🚚",
        body: "Order #TRJ-1042 has been shipped and will reach you in 2–3 days.",
        data: { type: "order-update" },
        receivedAt: ago(12),
        read: false,
      },
      {
        id: "demo-promo",
        userId,
        title: "Weekend flash sale — up to 40% off",
        body: "Supporter editions are discounted until Sunday midnight. Don't miss out!",
        data: { type: "promo" },
        receivedAt: ago(60 * 3),
        read: false,
      },
      {
        id: "demo-cart",
        userId,
        title: "You left something behind 👀",
        body: "Your RETRO 50' jersey is still in the cart — and stock is limited.",
        data: { type: "abandoned-cart" },
        receivedAt: ago(60 * 8),
        read: true,
      },
      {
        id: "demo-loyalty",
        userId,
        title: "+150 points earned!",
        body: "Your last order earned you 150 Taraji points. You're 200 away from a free-shipping coupon.",
        data: { type: "loyalty" },
        receivedAt: ago(60 * 30),
        read: false,
      },
      {
        id: "demo-event",
        userId,
        title: "Match day! EST vs Wydad 🔴🟡",
        body: "Kick-off tonight at 20:00, Stade Hammadi Agrebi. Gear up with the Champions League collection.",
        data: { type: "event" },
        receivedAt: ago(60 * 50),
        read: true,
      },
    ];
    seeds.forEach(add);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/home");
  };

  // Same deep-link mapping the push tap handler uses.
  const handleOpen = (n: InboxNotification) => {
    markRead(n.id);
    const type = n.data?.type as string | undefined;
    const orderId = n.data?.orderId as string | undefined;
    const collectionSlug = n.data?.collectionSlug as string | undefined;

    switch (type) {
      case "order-update":
        if (orderId) {
          router.push({ pathname: "/order/[id]", params: { id: orderId } });
        } else {
          router.push("/orders");
        }
        return;
      case "abandoned-cart":
        router.push("/(tabs)/cart");
        return;
      case "promo":
        if (collectionSlug) {
          router.push({
            pathname: "/collection/[name]",
            params: { name: collectionSlug },
          });
        }
        return;
      case "loyalty":
        router.push("/rewards");
        return;
      case "support":
        router.push("/support");
        return;
      case "event": {
        const slug = n.data?.eventSlug as string | undefined;
        if (slug) {
          router.push({ pathname: "/event/[slug]", params: { slug } });
        }
        return;
      }
      default:
        // Generic announcement — nothing to open, marking read is enough.
        return;
    }
  };

  const handleClearAll = async () => {
    const ok = await showConfirm({
      title: t("notifications.clearTitle"),
      message: t("notifications.clearMsg"),
      confirmText: t("notifications.clear"),
      tone: "danger",
    });
    if (ok) clearAll(userId);
  };

  return (
    <View style={s.screen}>
      {/* Header */}
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle} numberOfLines={1}>
            {t("notifications.title")}
          </Text>
          {unreadCount > 0 && (
            <View style={s.unreadBadge}>
              <Text style={s.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
          <View style={{ flex: 1, minWidth: scale(8) }} />
          {unreadCount > 0 && (
            <TouchableOpacity onPress={() => markAllRead(userId)}>
              <Text style={s.headerAction} numberOfLines={1}>
                {t("notifications.markAllRead")}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!permissionGranted && (
        <TouchableOpacity
          style={s.permWarn}
          activeOpacity={0.85}
          onPress={() => Linking.openSettings()}
        >
          <Ionicons name="notifications-off" size={scale(18)} color="#9b1917" />
          <View style={{ flex: 1 }}>
            <Text style={s.permWarnTitle}>{t("notifications.permTitle")}</Text>
            <Text style={s.permWarnSub}>{t("notifications.permSub")}</Text>
          </View>
          <Text style={s.permWarnAction}>{t("notifications.enable")}</Text>
        </TouchableOpacity>
      )}

      {notifications.length === 0 ? (
        <View style={s.empty}>
          <View style={s.emptyIconWrap}>
            <Ionicons
              name="notifications-off-outline"
              size={scale(54)}
              color="#ddd"
            />
          </View>
          <Text style={s.emptyTitle}>{t("notifications.emptyTitle")}</Text>
          <Text style={s.emptySub}>{t("notifications.emptySub")}</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          {(["Today", "Earlier"] as const).map((section) => {
            const cutoff = Date.now() - 24 * 60 * 60 * 1000;
            const items = notifications.filter((n) => {
              const t = new Date(n.receivedAt).getTime();
              return section === "Today" ? t >= cutoff : t < cutoff;
            });
            if (items.length === 0) return null;
            return (
              <View key={section}>
                <Text style={s.sectionLabel}>
                  {section === "Today"
                    ? t("notifications.today")
                    : t("notifications.earlier")}
                </Text>
                {items.map((n) => {
                  const visual = resolveVisual(n);
                  return (
                    <TouchableOpacity
                      key={n.id}
                      style={[s.card, !n.read && s.cardUnread]}
                      activeOpacity={0.75}
                      onPress={() => handleOpen(n)}
                      onLongPress={async () => {
                        const ok = await showConfirm({
                          title: t("notifications.removeTitle"),
                          message: t("notifications.removeMsg"),
                          confirmText: t("common.remove"),
                          tone: "danger",
                        });
                        if (ok) remove(n.id);
                      }}
                    >
                      <View
                        style={[s.iconWrap, { backgroundColor: visual.bg }]}
                      >
                        <Ionicons
                          name={visual.icon}
                          size={scale(20)}
                          color={visual.color}
                        />
                      </View>
                      <View style={s.body}>
                        <View style={s.topRow}>
                          <View
                            style={[s.typeChip, { backgroundColor: visual.bg }]}
                          >
                            <Text
                              style={[s.typeChipText, { color: visual.color }]}
                            >
                              {t(visual.label)}
                            </Text>
                          </View>
                          <Text style={s.time}>
                            {relativeTime(n.receivedAt, t)}
                          </Text>
                          {!n.read && <View style={s.dot} />}
                        </View>
                        <Text
                          style={[s.title, !n.read && s.titleUnread]}
                          numberOfLines={1}
                        >
                          {n.title}
                        </Text>
                        {!!n.body && (
                          <Text style={s.message} numberOfLines={2}>
                            {n.body}
                          </Text>
                        )}
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={scale(15)}
                        color="#ccc"
                        style={s.chevron}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            );
          })}

          <TouchableOpacity style={s.clearBtn} onPress={handleClearAll}>
            <Ionicons name="trash-outline" size={scale(14)} color="#888" />
            <Text style={s.clearBtnText}>{t("notifications.clearAll")}</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}
