import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { showLogoutToast } from "../api/client";
import { useAuthStore } from "../store/authStore";
import type {
  EditProfilePayload,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
} from "../types/auth";

export const authKeys = {
  me: ["auth", "me"] as const,
};

/** Current user from the store. */
export const useCurrentUser = () => useAuthStore((s) => s.user);

/** Whether the user is authenticated (has an access token). */
export const useIsAuthenticated = () =>
  useAuthStore((s) => Boolean(s.accessToken));

/** Fetch /auth/me — keep Zustand user in sync. */
export const useMe = (enabled = true) => {
  const setUser = useAuthStore((s) => s.setUser);
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));

  return useQuery({
    queryKey: authKeys.me,
    queryFn: async () => {
      const user = await authApi.me();
      setUser(user);
      return user;
    },
    enabled: enabled && hasToken,
    staleTime: 1000 * 60 * 5,
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: (data) => setAuth(data),
  });
};

export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: (payload: LoginPayload) => authApi.login(payload),
    onSuccess: (data) => setAuth(data),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const clear = useAuthStore((s) => s.clear);
  const refreshToken = useAuthStore((s) => s.refreshToken);
  const firstName = useAuthStore((s) => s.user?.firstName);

  return useMutation({
    mutationFn: async () => {
      if (refreshToken) {
        try {
          await authApi.logout(refreshToken);
        } catch {
          // ignore — still sign out locally
        }
      }
    },
    onSettled: () => {
      clear();
      queryClient.clear();
      showLogoutToast(firstName);
    },
  });
};

export const useLogoutAll = () => {
  const queryClient = useQueryClient();
  const clear = useAuthStore((s) => s.clear);
  const firstName = useAuthStore((s) => s.user?.firstName);
  return useMutation({
    mutationFn: () => authApi.logoutAll(),
    onSettled: () => {
      clear();
      queryClient.clear();
      showLogoutToast(firstName);
    },
  });
};

export const useForgotPassword = () =>
  useMutation({
    mutationFn: (payload: ForgotPasswordPayload) =>
      authApi.forgotPassword(payload),
  });

export const useVerifyOtp = () =>
  useMutation({
    mutationFn: (payload: VerifyOtpPayload) => authApi.verifyOtp(payload),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: (payload: ResetPasswordPayload) =>
      authApi.resetPassword(payload),
  });

export const useDeleteAccount = () => {
  const queryClient = useQueryClient();
  const clear = useAuthStore((s) => s.clear);
  return useMutation({
    mutationFn: () => authApi.deleteAccount(),
    onSuccess: () => {
      clear();
      queryClient.clear();
    },
  });
};

export const useEditProfile = () => {
  const setUser = useAuthStore((s) => s.setUser);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: EditProfilePayload) => authApi.editProfile(payload),
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData(authKeys.me, user);
    },
  });
};
