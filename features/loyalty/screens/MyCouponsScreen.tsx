import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo } from "react";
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

function valueLabel(c: ActiveCoupon): string {
  if (c.kind === "percent" && c.value != null) return `${c.value}% off`;
  if (c.kind === "shipping" || c.kind === "free_shipping") return "Free shipping";
  if (c.value != null) return `${c.value} TND off`;
  return c.title || "Reward";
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
        title: sc.title ?? "Reward",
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
  }, [serverCoupons, serverReady, localCoupons, userId]);

  return (
    <View style={s.screen}>
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>My Coupons</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        <Text style={s.intro}>
          Coupons you unlocked with your points. Apply a code at checkout to use
          it. Each code works once.
        </Text>

        {coupons.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="ticket-outline" size={scale(48)} color="#ccc" />
            <Text style={s.emptyTitle}>
              {isLoading ? "Loading your coupons…" : "No active coupons"}
            </Text>
            {!isLoading && (
              <>
                <Text style={s.emptySub}>
                  Redeem your points in the Rewards Store to unlock coupons.
                </Text>
                <TouchableOpacity
                  style={s.storeBtn}
                  onPress={() => router.replace("/rewards")}
                >
                  <Text style={s.storeBtnText}>Go to Rewards Store</Text>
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
                  <Text style={s.cardValue}>{valueLabel(c)}</Text>
                  <View style={[s.statusBadge, s.badgeActive]}>
                    <Text style={[s.statusText, s.statusTextActive]}>
                      Active
                    </Text>
                  </View>
                </View>
                {c.title && c.title !== valueLabel(c) ? (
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
                    Expires{" "}
                    {new Date(c.expiresAt).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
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
