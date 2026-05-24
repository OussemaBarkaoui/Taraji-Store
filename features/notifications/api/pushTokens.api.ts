import { apiClient } from "@/features/auth/api/client";

/**
 * Push-token endpoints, scoped to the authenticated user.
 *
 *   POST   /users/me/push-token  { token, platform } — upsert
 *   DELETE /users/me/push-token  { token? }         — remove this device,
 *                                                     or all of the user's
 *                                                     devices if no token
 *                                                     given (used on logout)
 *
 * Uses `_skipErrorToast` so a missing endpoint or 4xx doesn't pop a
 * scary toast on every screen — push registration is best-effort.
 */
export const pushTokensApi = {
  register: async (token: string, platform: "ios" | "android"): Promise<void> => {
    await apiClient.post(
      "/users/me/push-token",
      { token, platform },
      { _skipErrorToast: true } as any,
    );
  },

  unregister: async (token?: string): Promise<void> => {
    await apiClient.delete("/users/me/push-token", {
      data: token ? { token } : undefined,
      _skipErrorToast: true,
    } as any);
  },
};
