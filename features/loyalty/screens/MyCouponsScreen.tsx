import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useMyCoupons } from "@/features/loyalty/hooks/useLoyalty";
import { useRedeemedCoupons } from "@/features/loyalty/store/redeemedCoupons";
import type { UserCoupon } from "@/features/loyalty/types/loyalty";
import { myCouponsStyles as s } from "./MyCouponsScreen.styles";

type ActiveCoupon = {
  code: string;
  title: string;
  value?: number;
  kind?: string;
  expiresAt?: string;
  sortAt: number;
};

function valueLabel(c: ActiveCoupon, t: TFunction): string {
  if (c.kind === "percent" && c.value != null)
    return t("loyalty.percentOff", { value: c.value });
  if (c.kind === "shipping" || c.kind === "free_shipping")
    return t("loyalty.freeShipping");
  if (c.value != null) return t("loyalty.tndOff", { value: c.value });
  return c.title || t("loyalty.reward");
}

function isExpired(expiresAt?: string): boolean {
  if (!expiresAt) return false;
  const t = new Date(expiresAt).getTime();
  return !Number.isNaN(t) && t < Date.now();
}

// Grace window: a just-redeemed code may lag the server list briefly, so we
// keep showing the local copy this long before the server can prune it.
const GRACE_MS = 5 * 60 * 1000;

export default function MyCouponsScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const userId = useAuthStore((st) => st.user?._id) ?? "";
  const serverQuery = useMyCoupons();
  const serverCoupons = (serverQuery.data ?? []) as UserCoupon[];
  const serverReady = serverQuery.isSuccess && Array.isArray(serverQuery.data);
  const isLoading = serverQuery.isLoading;
  const localCoupons = useRedeemedCoupons((st) => st.coupons);
  const removeLocal = useRedeemedCoupons((st) => st.remove);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/order");
  };

  // Self-heal the device cache against the authoritative server list:
  // once the server knows a code (any status) or the local copy is no longer
  // fresh, drop it — the server now owns the truth.
  useEffect(() => {
    if (!serverReady) return;
    const serverCodes = new Set(serverCoupons.map((c) => c.code));
    localCoupons.forEach((lc) => {
      if (lc.userId && lc.userId !== userId) return;
      const recent =
        Date.now() - new Date(lc.redeemedAt).getTime() < GRACE_MS;
      if (serverCodes.has(lc.code) || !recent) removeLocal(lc.code);
    });
  }, [serverReady, serverCoupons, localCoupons, userId, removeLocal]);

  // Show only ACTIVE coupons (usable now). Used / expired / revoked are hidden
  // — they aren't actionable and would just be clutter. Server is the source
  // of truth; recent local-only redemptions appear optimistically until the
  // server surfaces them.
  const coupons = useMemo<ActiveCoupon[]>(() => {
    const byCode = new Map<string, ActiveCoupon>();

    for (const sc of serverCoupons) {
      if (sc.status !== "active") continue;
      byCode.set(sc.code, {
        code: sc.code,
        title: sc.title ?? t("loyalty.reward"),
        value: sc.value,
        kind: sc.kind,
        expiresAt: sc.expiresAt,
        sortAt: new Date(sc.redeemedAt ?? 0).getTime() || 0,
      });
    }

    for (const lc of localCoupons) {
      if (lc.userId && lc.userId !== userId) continue;
      if (byCode.has(lc.code)) continue;
      const recent =
        Date.now() - new Date(lc.redeemedAt).getTime() < GRACE_MS;
      // When the server is authoritative, only keep brand-new local codes it
      // hasn't surfaced yet. Otherwise (server offline) fall back to local.
      if (serverReady && !recent) continue;
      if (isExpired(lc.expiresAt)) continue;
      byCode.set(lc.code, {
        code: lc.code,
        title: lc.title,
        value: lc.couponValue,
        kind: lc.couponKind ?? (lc.type === "free_shipping" ? "shipping" : "fixed"),
        expiresAt: lc.expiresAt,
        sortAt: new Date(lc.redeemedAt).getTime() || 0,
      });
    }

    return [...byCode.values()].sort((a, b) => b.sortAt - a.sortAt);
  }, [serverCoupons, serverReady, localCoupons, userId, t]);

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>{t("loyalty.myCouponsTitle")}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        <Text style={s.intro}>{t("loyalty.couponsIntro")}</Text>

        {coupons.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="ticket-outline" size={scale(48)} color="#ccc" />
            <Text style={s.emptyTitle}>
              {isLoading
                ? t("loyalty.loadingCoupons")
                : t("loyalty.noActiveCoupons")}
            </Text>
            {!isLoading && (
              <>
                <Text style={s.emptySub}>{t("loyalty.redeemToUnlock")}</Text>
                <TouchableOpacity
                  style={s.storeBtn}
                  onPress={() => router.replace("/rewards")}
                >
                  <Text style={s.storeBtnText}>{t("loyalty.goToStore")}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : (
          coupons.map((c) => (
            <View key={c.code} style={s.card}>
              <View style={s.cardLeft}>
                <Ionicons name="ticket" size={scale(22)} color="#9b1917" />
              </View>
              <View style={s.cardBody}>
                <View style={s.cardTopRow}>
                  <Text style={s.cardValue}>{valueLabel(c, t)}</Text>
                  <View style={[s.statusBadge, s.badgeActive]}>
                    <Text style={[s.statusText, s.statusTextActive]}>
                      {t("loyalty.active")}
                    </Text>
                  </View>
                </View>
                {c.title && c.title !== valueLabel(c, t) ? (
                  <Text style={s.cardTitle} numberOfLines={1}>
                    {c.title}
                  </Text>
                ) : null}
                <View style={s.codeBox}>
                  <Text style={s.code} selectable>
                    {c.code}
                  </Text>
                </View>
                {c.expiresAt ? (
                  <Text style={s.expiry}>
                    {t("loyalty.expires", {
                      date: new Date(c.expiresAt).toLocaleDateString(undefined, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }),
                    })}
                  </Text>
                ) : null}
              </View>
            </View>
          ))
        )}

        <View style={{ height: scale(40) }} />
      </ScrollView>
    </View>
  );
}
