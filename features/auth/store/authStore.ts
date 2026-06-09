import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthTokens, User } from "../types/auth";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isHydrated: boolean;
  setAuth: (payload: { user: User } & AuthTokens) => void;
  setTokens: (tokens: AuthTokens) => void;
  setUser: (user: User | null) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isHydrated: false,
      setAuth: ({ user, accessToken, refreshToken }) =>
        set({ user, accessToken, refreshToken }),
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),
      setUser: (user) => set({ user }),
      clear: () =>
        set({ user: null, accessToken: null, refreshToken: null }),
    }),
    {
      name: "tarji-auth",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
);

// Flag hydration completion via the persist API. `onFinishHydration` fires
// AFTER the persisted state is fully merged, so the flag can't be clobbered by
// the merge that finalizes right after — that race is what left the app stuck
// on the splash on a cold reopen (when there's a saved session to merge).
// `hasHydrated()` covers the case where hydration already finished by now.
useAuthStore.persist.onFinishHydration(() => {
  useAuthStore.setState({ isHydrated: true });
});
if (useAuthStore.persist.hasHydrated()) {
  useAuthStore.setState({ isHydrated: true });
}

export const getAccessToken = () => useAuthStore.getState().accessToken;
export const getRefreshToken = () => useAuthStore.getState().refreshToken;
