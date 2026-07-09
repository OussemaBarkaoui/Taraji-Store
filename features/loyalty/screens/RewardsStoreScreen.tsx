import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { scale } from "@/shared/utils/responsive";
import { ApiError } from "@/features/auth/api/client";
import { showConfirm } from "@/shared/components/ConfirmDialog";
import { showToast } from "@/shared/components/Toast";
import ShimmerBlock from "@/shared/components/ShimmerBlock";
import { useAuthStore } from "@/features/auth/store/authStore";
import {
  useLoyaltyMe,
  useRedeemReward,
  useRewards,
  useSeason,
} from "@/features/loyalty/hooks/useLoyalty";
import { useRedeemedCoupons } from "@/features/loyalty/store/redeemedCoupons";
import {
  graceDaysRemaining,
  seasonStatus,
} from "@/features/loyalty/data/seasonConstants";
import type { Reward, RewardType } from "@/features/loyalty/types/loyalty";
import { rewardsStoreStyles as s } from "./RewardsStoreScreen.styles";

const ICONS: Record<RewardType, keyof typeof Ionicons.glyphMap> = {
  coupon: "pricetag",
  free_shipping: "car",
  gift: "gift",
};

export default function RewardsStoreScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { data: me } = useLoyaltyMe();
  const { data: rewards = [], isLoading } = useRewards();
  const { data: season } = useSeason();
  const redeem = useRedeemReward();
  const addCoupon = useRedeemedCoupons((st) => st.add);
  const userId = useAuthStore((st) => st.user?._id) ?? "";

  const balance = me?.balance ?? 0;
  // active → normal store · grace → store + "last call" banner (redeeming still
  // open on the ended season) · closed → full-time state, store shut.
  const status = seasonStatus(season);
  const graceDays = graceDaysRemaining(season);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/order");
  };

  const handleRedeem = async (reward: Reward) => {
    if (balance < reward.pointsCost) {
      showToast({
        kind: "warning",
        title: t("loyalty.notEnoughYet"),
        message: t("loyalty.needMore", {
          count: (reward.pointsCost - balance).toLocaleString(),
        }),
      });
      return;
    }

    const ok = await showConfirm({
      title: t("loyalty.redeemQ", { title: reward.title }),
      message: t("loyalty.redeemMsg", {
        cost: reward.pointsCost.toLocaleString(),
        balance: balance.toLocaleString(),
      }),
      confirmText: t("loyalty.redeem"),
      tone: "warning",
    });
    if (!ok) return;

    try {
      const res = await redeem.mutateAsync(reward.id);
      // Save the code locally so it's never lost — it lives in "My Coupons".
      addCoupon({
        code: res.couponCode,
        userId,
        title: reward.title,
        type: reward.type,
        couponValue: reward.couponValue,
        couponKind: reward.couponKind,
        redeemedAt: new Date().toISOString(),
        // Backend mints codes valid for 30 days from redemption.
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      const seeCoupons = await showConfirm({
        title: t("loyalty.rewardUnlocked"),
        tone: "success",
        confirmText: t("loyalty.viewMyCoupons"),
        cancelText: t("loyalty.done"),
        message: t("loyalty.couponMsg", {
          code: res.couponCode,
          title: reward.title,
          balance: res.newBalance.toLocaleString(),
        }),
      });
      if (seeCoupons) router.push("/my-coupons");
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        showToast({ kind: "warning", title: t("loyalty.notEnoughForReward") });
      } else if (err instanceof ApiError && err.status === 409) {
        showToast({ kind: "warning", title: t("loyalty.noLongerAvailable") });
      } else {
        showToast({
          kind: "error",
          title: t("loyalty.couldntRedeem"),
          message: t("loyalty.tryAgainMoment"),
        });
      }
    }
  };

  return (
    <View style={s.screen}>
      {/* Header */}
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity style={s.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={scale(20)} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle}>{t("loyalty.rewardsStore")}</Text>
          <TouchableOpacity
            style={s.couponsLink}
            activeOpacity={0.8}
            onPress={() => router.push("/my-coupons")}
          >
            <Ionicons name="ticket" size={scale(14)} color="#f9b418" />
            <Text style={s.couponsLinkText}>{t("loyalty.myCouponsLink")}</Text>
          </TouchableOpacity>
        </View>
        <View style={s.balancePill}>
          <Ionicons name="star" size={scale(14)} color="#0b0b0b" />
          <Text style={s.balanceText}>
            {t("loyalty.ptsToSpend", { count: balance.toLocaleString() })}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        {status === "closed" ? (
          /* ── Full time — the season is over, the store is closed ── */
          <View style={s.endedWrap}>
            <View style={s.endedIconWrap}>
              <Ionicons name="trophy" size={scale(48)} color="#f9b418" />
              <View style={s.endedTimeBadge}>
                <Ionicons name="time" size={scale(17)} color="#f9b418" />
              </View>
            </View>
            <Text style={s.endedTitle}>{t("loyalty.seasonEndedTitle")}</Text>
            <Text style={s.endedSub}>
              {t("loyalty.seasonEndedSub", { name: season?.name })}
            </Text>
            <View style={s.endedDivider} />
            <View style={s.endedNoteRow}>
              <Ionicons name="ticket-outline" size={scale(16)} color="#f9b418" />
              <Text style={s.endedNoteText}>
                {t("loyalty.seasonEndedCouponNote")}
              </Text>
            </View>
            <TouchableOpacity
              style={s.endedCta}
              activeOpacity={0.85}
              onPress={() => router.push("/my-coupons")}
              accessibilityRole="button"
              accessibilityLabel={t("loyalty.viewMyCoupons")}
            >
              <Ionicons name="ticket" size={scale(15)} color="#f9b418" />
              <Text style={s.endedCtaText}>{t("loyalty.viewMyCoupons")}</Text>
            </TouchableOpacity>
          </View>
        ) : (
        <>
        {status === "grace" && (
          <View style={s.graceBanner}>
            <Ionicons name="hourglass" size={scale(18)} color="#9b1917" />
            <View style={{ flex: 1 }}>
              <Text style={s.graceTitle}>
                {t("loyalty.graceTitle")}{"  "}
                <Text style={s.graceDays}>
                  {t("loyalty.graceDaysLeft", { count: graceDays })}
                </Text>
              </Text>
              <Text style={s.graceText}>{t("loyalty.graceBanner")}</Text>
            </View>
          </View>
        )}
        <Text style={s.intro}>{t("loyalty.storeIntro")}</Text>

        {isLoading ? (
          <View>
            {Array.from({ length: 4 }).map((_, i) => (
              <ShimmerBlock key={`rw-sk-${i}`} style={s.skeletonCard} />
            ))}
          </View>
        ) : rewards.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="gift-outline" size={scale(48)} color="#ccc" />
            <Text style={s.emptyTitle}>{t("loyalty.noRewards")}</Text>
            <Text style={s.emptySub}>{t("loyalty.noRewardsSub")}</Text>
          </View>
        ) : (
          rewards.map((reward) => {
            const affordable = balance >= reward.pointsCost;
            const unavailable = reward.available === false;
            const disabled =
              unavailable ||
              !affordable ||
              (redeem.isPending && redeem.variables === reward.id);
            const isThisPending =
              redeem.isPending && redeem.variables === reward.id;

            return (
              <View key={reward.id} style={s.card}>
                <View style={s.cardIcon}>
                  <Ionicons
                    name={ICONS[reward.type] ?? "gift"}
                    size={scale(22)}
                    color="#9b1917"
                  />
                </View>
                <View style={s.cardBody}>
                  <Text style={s.cardTitle} numberOfLines={1}>
                    {reward.title}
                  </Text>
                  <Text style={s.cardDesc} numberOfLines={2}>
                    {reward.description}
                  </Text>
                  <View style={s.cardBottom}>
                    <View style={s.costPill}>
                      <Ionicons name="star" size={scale(11)} color="#b9770e" />
                      <Text style={s.costText}>
                        {t("loyalty.ptsCost", {
                          count: reward.pointsCost.toLocaleString(),
                        })}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={[s.redeemBtn, disabled && s.redeemBtnDisabled]}
                      activeOpacity={0.85}
                      disabled={disabled}
                      onPress={() => handleRedeem(reward)}
                    >
                      <Text
                        style={[
                          s.redeemText,
                          disabled && s.redeemTextDisabled,
                        ]}
                      >
                        {unavailable
                          ? t("loyalty.unavailable")
                          : isThisPending
                            ? t("loyalty.redeeming")
                            : affordable
                              ? t("loyalty.redeem")
                              : t("loyalty.notEnough")}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}
        </>
        )}

        <View style={{ height: scale(40) }} />
      </ScrollView>
    </View>
  );
}
