import { apiClient } from "./client";
import type {
  AuthResponse,
  AuthTokens,
  EditProfilePayload,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  User,
  VerifyOtpPayload,
} from "../types/auth";

export const authApi = {
  register: async (payload: RegisterPayload) => {
    const { data } = await apiClient.post<AuthResponse>(
      "/auth/register",
      payload,
    );
    return data;
  },

  login: async (payload: LoginPayload) => {
    const { data } = await apiClient.post<AuthResponse>(
      "/auth/login",
      payload,
    );
    return data;
  },

  refresh: async (refreshToken: string) => {
    const { data } = await apiClient.post<AuthTokens>("/auth/refresh", {
      refreshToken,
    });
    return data;
  },

  logout: async (refreshToken: string) => {
    const { data } = await apiClient.post<{ success: boolean }>(
      "/auth/logout",
      { refreshToken },
    );
    return data;
  },

  logoutAll: async () => {
    const { data } = await apiClient.post<{ success: boolean }>(
      "/auth/logout-all",
    );
    return data;
  },

  forgotPassword: async (payload: ForgotPasswordPayload) => {
    const { data } = await apiClient.post<{ success: boolean }>(
      "/auth/forgot-password",
      payload,
    );
    return data;
  },

  verifyOtp: async (payload: VerifyOtpPayload) => {
    const { data } = await apiClient.post<{ success: boolean }>(
      "/auth/verify-otp",
      payload,
    );
    return data;
  },

  resetPassword: async (payload: ResetPasswordPayload) => {
    const { data } = await apiClient.post<{ success: boolean }>(
      "/auth/reset-password",
      payload,
    );
    return data;
  },

  me: async () => {
    const { data } = await apiClient.get<User>("/auth/me");
    return data;
  },

  editProfile: async (payload: EditProfilePayload) => {
    const { data } = await apiClient.patch<User>("/users/profile", payload);
    return data;
  },

  /**
   * Permanently delete the current user's account. Backend should cascade
   * (orders, loyalty, cart, favorites, addresses, push tokens) and revoke all
   * sessions. `_skipErrorToast` so the screen shows a specific message.
   */
  deleteAccount: async () => {
    const { data } = await apiClient.delete<{ success: boolean }>(
      "/users/account",
      { _skipErrorToast: true } as any,
    );
    return data;
  },
};
