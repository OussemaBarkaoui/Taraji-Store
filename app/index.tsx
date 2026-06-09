import { Redirect } from "expo-router";
import { useAuthStore } from "@/features/auth/store/authStore";

export default function RootScreen() {
  // app/_layout.tsx already gates rendering until the session has hydrated (or
  // a safety timeout elapsed), so by the time this mounts the token is loaded.
  const isAuthed = useAuthStore((s) => Boolean(s.accessToken));
  return <Redirect href={isAuthed ? "/(tabs)/home" : "/auth/login"} />;
}
