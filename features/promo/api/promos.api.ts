import { apiClient } from "@/features/auth/api/client";
import type { Promo } from "../types/promo";

export const promosApi = {
  /** Public — active promos ordered by `order` asc. */
  list: async (): Promise<Promo[]> => {
    const { data } = await apiClient.get<{ items: Promo[] }>("/promos", {
      _skipErrorToast: true,
    } as any);
    return data.items;
  },
};
