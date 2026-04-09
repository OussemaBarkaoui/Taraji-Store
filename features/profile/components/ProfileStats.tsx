import { Text, View } from "react-native";
import { profileStatsStyles as styles } from "./ProfileStats.styles";

type Stat = {
  label: string;
  value: string;
};

type ProfileStatsProps = {
  stats: Stat[];
};

export function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <View style={styles.statsRow}>
      {stats.map((stat, index) => (
        <View key={stat.label} style={styles.statItem}>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
          {index < stats.length - 1 && <View style={styles.statDivider} />}
        </View>
      ))}
    </View>
  );
}
