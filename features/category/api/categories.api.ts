import { apiClient } from "@/features/auth/api/client";
import type { CategoryTreeResponse } from "../types";

export const categoriesApi = {
  /** Public — full active tree, nested, ordered. No pagination. */
  getTree: async (): Promise<CategoryTreeResponse> => {
    const { data } = await apiClient.get<CategoryTreeResponse>(
      "/categories/tree",
      { _skipErrorToast: true } as any,
    );
    return data;
  },
};
