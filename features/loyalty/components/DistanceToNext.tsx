import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { scale } from "@/shared/utils/responsive";
import type { MyRank } from "../types/loyalty";
import { distanceToNextStyles as styles } from "./DistanceToNext.styles";

type Props = {

  myRank: MyRank | undefined;
};

export function DistanceToNext({ myRank }: Props) {
  const { t } = useTranslation();
  if (!myRank) return null;
  if (myRank.rank == null || myRank.rank === 1) return null;
  if (myRank.pointsToNextRank == null || myRank.pointsToNextRank <= 0) {
    return null;
  }

  const firstName = myRank.nextRankFirstName ?? "";
  const lastInitial = myRank.nextRankLastNameInitial ?? "";
  const aboveName = firstName
    ? `${firstName} ${lastInitial}${lastInitial.endsWith(".") ? "" : "."}`
    : t("loyalty.rankNum", { rank: myRank.rank - 1 });

  return (
    <View style={styles.wrap}>
      <View style={styles.iconWrap}>
        <Ionicons name="trending-up" size={scale(14)} color="#2ecc71" />
      </View>
      <Text style={styles.text} numberOfLines={2}>
        <Text style={styles.points}>
          {t("loyalty.ptsValue", {
            points: myRank.pointsToNextRank.toLocaleString(),
          })}
        </Text>{" "}
        {t("loyalty.toOvertake")}{" "}
        <Text style={styles.name}>{aboveName}</Text> (#
        {myRank.rank - 1})
      </Text>
    </View>
  );
}
