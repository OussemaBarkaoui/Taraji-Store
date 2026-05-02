import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";
import { useLoyaltyMe } from "../hooks/useLoyalty";
import { pointsHeaderStyles as styles } from "./PointsHeader.styles";

export function PointsHeader() {
  const { data, isLoading } = useLoyaltyMe();

  const shimmer = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    if (!isLoading) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isLoading, shimmer]);

  if (isLoading || !data) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.label}>POINTS BALANCE</Text>
        <Animated.View style={[styles.skelBar, { opacity: shimmer }]} />
        <Animated.View style={[styles.skelSub, { opacity: shimmer }]} />
      </View>
    );
  }

  const { balance, lifetimeEarned, lifetimeSpent } = data;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>POINTS BALANCE</Text>
      <View style={styles.balanceRow}>
        <Text style={styles.balance}>{balance.toLocaleString()}</Text>
        <Text style={styles.pts}>PTS</Text>
      </View>
      <Text style={styles.subtitle}>
        EARNED {lifetimeEarned.toLocaleString()} · SPENT{" "}
        {lifetimeSpent.toLocaleString()}
      </Text>
    </View>
  );
}
