import { FontAwesome5 } from "@expo/vector-icons";

export function SoccerBall({ size }: { size: number }) {
  return (
    <FontAwesome5
      name="futbol"
      size={size}
      color="black"
      solid            
    />
  );
}