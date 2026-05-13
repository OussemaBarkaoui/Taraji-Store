import { apiClient } from "@/features/auth/api/client";
import type {
  Collection,
  CollectionDetail,
  CollectionsListResponse,
} from "../types";

export const collectionsApi = {
  /** Public — active collections sorted by `order`. No `productIds`. */
  list: async (): Promise<Collection[]> => {
    const { data } = await apiClient.get<CollectionsListResponse>(
      "/collections",
      { _skipErrorToast: true } as any,
    );
    return data.items;
  },

  /** Public — full collection doc including `productIds`. 404 on inactive. */
  bySlug: async (slug: string): Promise<CollectionDetail> => {
    const { data } = await apiClient.get<CollectionDetail>(
      `/collections/${slug}`,
      { _skipErrorToast: true } as any,
    );
    return data;
  },
};
