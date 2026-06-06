import { Ionicons } from "@expo/vector-icons";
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
} from "@/features/loyalty/hooks/useLoyalty";
import { useRedeemedCoupons } from "@/features/loyalty/store/redeemedCoupons";
import type { Reward, RewardType } from "@/features/loyalty/types/loyalty";
import { rewardsStoreStyles as s } from "./RewardsStoreScreen.styles";

const ICONS: Record<RewardType, keyof typeof Ionicons.glyphMap> = {
  coupon: "pricetag",
  free_shipping: "car",
  gift: "gift",
};

export default function RewardsStoreScreen() {
  const router = useRouter();
  const { data: me } = useLoyaltyMe();
  const { data: rewards = [], isLoading } = useRewards();
  const redeem = useRedeemReward();
  const addCoupon = useRedeemedCoupons((st) => st.add);
  const userId = useAuthStore((st) => st.user?._id) ?? "";

  const balance = me?.balance ?? 0;

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/order");
  };

  const handleRedeem = async (reward: Reward) => {
    if (balance < reward.pointsCost) {
      showToast({
        kind: "warning",
        title: "Not enough points yet",
        message: `You need ${(reward.pointsCost - balance).toLocaleString()} more points.`,
      });
      return;
    }

    const ok = await showConfirm({
      title: `Redeem "${reward.title}"?`,
      message: `This will use ${reward.pointsCost.toLocaleString()} of your ${balance.toLocaleString()} points. You'll get a coupon code to use at checkout.`,
      confirmText: "Redeem",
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
        title: "Reward unlocked!",
        tone: "success",
        confirmText: "View my coupons",
        cancelText: "Done",
        message: `Your coupon code:\n\n${res.couponCode}\n\nIt's saved in "My Coupons". Apply it at checkout to use your "${reward.title}". You have ${res.newBalance.toLocaleString()} points left.`,
      });
      if (seeCoupons) router.push("/my-coupons");
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        showToast({ kind: "warning", title: "Not enough points for this reward" });
      } else if (err instanceof ApiError && err.status === 409) {
        showToast({ kind: "warning", title: "This reward is no longer available" });
      } else {
        showToast({
          kind: "error",
          title: "Couldn't redeem",
          message: "Please try again in a moment.",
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
          <Text style={s.headerTitle}>Rewards Store</Text>
          <TouchableOpacity
            style={s.couponsLink}
            activeOpacity={0.8}
            onPress={() => router.push("/my-coupons")}
          >
            <Ionicons name="ticket" size={scale(14)} color="#f9b418" />
            <Text style={s.couponsLinkText}>My coupons</Text>
          </TouchableOpacity>
        </View>
        <View style={s.balancePill}>
          <Ionicons name="star" size={scale(14)} color="#0b0b0b" />
          <Text style={s.balanceText}>{balance.toLocaleString()} pts to spend</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scroll}
      >
        <Text style={s.intro}>
          Spend the points you've earned. Heads up — redeeming lowers your
          balance and your leaderboard standing, so it's a trade-off between
          climbing the ranking and cashing in rewards.
        </Text>

        {isLoading ? (
          <View>
            {Array.from({ length: 4 }).map((_, i) => (
              <ShimmerBlock key={`rw-sk-${i}`} style={s.skeletonCard} />
            ))}
          </View>
        ) : rewards.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="gift-outline" size={scale(48)} color="#ccc" />
            <Text style={s.emptyTitle}>No rewards available right now</Text>
            <Text style={s.emptySub}>
              Check back soon — new rewards are added regularly.
            </Text>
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
                        {reward.pointsCost.toLocaleString()} pts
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
                          ? "Unavailable"
                          : isThisPending
                            ? "Redeeming…"
                            : affordable
                              ? "Redeem"
                              : "Not enough"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })
        )}

        <View style={{ height: scale(40) }} />
      </ScrollView>
    </View>
  );
}
