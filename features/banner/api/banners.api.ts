import { apiClient } from "@/features/auth/api/client";
import type { Banner } from "../types/banner";

export const bannersApi = {
  /** Public — list of active banners ordered by `order` asc. */
  list: async (): Promise<Banner[]> => {
    const { data } = await apiClient.get<{ items: Banner[] }>("/banners", {
      _skipErrorToast: true,
    } as any);
    return data.items;
  },
};
