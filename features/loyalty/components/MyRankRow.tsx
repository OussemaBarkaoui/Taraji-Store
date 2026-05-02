import { Text, View } from "react-native";
import type { MyRank } from "../types/loyalty";
import { myRankRowStyles as styles } from "./MyRankRow.styles";

interface Props {
  data: MyRank;
}

export function MyRankRow({ data }: Props) {
  if (data.rank === null) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.unranked}>
          Unranked — earn points to climb the leaderboard.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.text}>
        #{data.rank} of {data.totalUsers.toLocaleString()}
      </Text>
      <Text style={styles.pts}>{data.points.toLocaleString()} PTS</Text>
    </View>
  );
}
