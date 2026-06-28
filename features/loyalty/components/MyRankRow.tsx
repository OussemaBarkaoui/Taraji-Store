import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import type { MyRank } from "../types/loyalty";
import { myRankRowStyles as styles } from "./MyRankRow.styles";

interface Props {
  data: MyRank;
}

export function MyRankRow({ data }: Props) {
  const { t } = useTranslation();
  if (data.rank === null) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.unranked}>{t("loyalty.unranked")}</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.text}>
        {t("loyalty.rankOf", {
          rank: data.rank,
          total: data.totalUsers.toLocaleString(),
        })}
      </Text>
      <Text style={styles.pts}>
        {t("loyalty.ptsValue", { points: data.points.toLocaleString() })}
      </Text>
    </View>
  );
}
