import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import type { MyRank } from "../types/loyalty";
import { distanceToNextStyles as styles } from "./DistanceToNext.styles";

type Props = {
  
  myRank: MyRank | undefined;
};

export function DistanceToNext({ myRank }: Props) {
  if (!myRank) return null;
  if (myRank.rank == null || myRank.rank === 1) return null;
  if (myRank.pointsToNextRank == null || myRank.pointsToNextRank <= 0) {
    return null;
  }

  const firstName = myRank.nextRankFirstName ?? "";
  const lastInitial = myRank.nextRankLastNameInitial ?? "";
  const aboveName = firstName
    ? `${firstName} ${lastInitial}${lastInitial.endsWith(".") ? "" : "."}`
    : `Rank #${myRank.rank - 1}`;

  return (
    <View style={styles.wrap}>
      <View style={styles.iconWrap}>
        <Ionicons name="trending-up" size={scale(14)} color="#2ecc71" />
      </View>
      <Text style={styles.text} numberOfLines={2}>
        <Text style={styles.points}>
          {myRank.pointsToNextRank.toLocaleString()} PTS
        </Text>{" "}
        to overtake <Text style={styles.name}>{aboveName}</Text> (#
        {myRank.rank - 1})
      </Text>
    </View>
  );
}
