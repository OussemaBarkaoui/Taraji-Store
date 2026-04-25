import { Text, View } from "react-native";

type Props = {
  styles: {
    strengthRow: any;
    strengthBars: any;
    strengthBar: any;
    strengthLabel: any;
  };
  password: string;
};

const LABELS = ["", "Weak", "Fair", "Good", "Strong"];
const COLORS = ["", "#e74c3c", "#f39c12", "#3498db", "#2ecc71"];

export const getPasswordStrength = (p: string) => {
  if (!p) return 0;
  let score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return score;
};

export default function PasswordStrengthMeter({ styles, password }: Props) {
  if (password.length === 0) return null;
  const strength = getPasswordStrength(password);
  const strengthLabel = LABELS[strength];
  const strengthColor = COLORS[strength];

  return (
    <View style={styles.strengthRow}>
      <View style={styles.strengthBars}>
        {[1, 2, 3, 4].map((i) => (
          <View
            key={i}
            style={[
              styles.strengthBar,
              { backgroundColor: i <= strength ? strengthColor : "rgba(255,255,255,0.08)" },
            ]}
          />
        ))}
      </View>
      <Text style={[styles.strengthLabel, { color: strengthColor }]}>
        {strengthLabel}
      </Text>
    </View>
  );
}
