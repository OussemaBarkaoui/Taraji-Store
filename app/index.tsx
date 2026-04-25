import { Redirect } from "expo-router";
import { useIsAuthenticated } from "@/features/auth/hooks/useAuth";

export default function RootScreen() {
  const isAuthed = useIsAuthenticated();
  return <Redirect href={isAuthed ? "/(tabs)/home" : "/auth/login"} />;
}
