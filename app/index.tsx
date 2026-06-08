import { Redirect } from "expo-router";
import { useAuthStore } from "@/features/auth/store/authStore";

export default function RootScreen() {
  // Wait for the persisted session to load from storage before deciding where
  // to send the user. Without this, on a cold start the token is briefly null
  // (storage read is async) and a returning user gets bounced to /auth/login.
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const isAuthed = useAuthStore((s) => Boolean(s.accessToken));

  if (!isHydrated) return null; // native splash stays up (see app/_layout.tsx)

  return <Redirect href={isAuthed ? "/(tabs)/home" : "/auth/login"} />;
}
