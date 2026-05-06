import { apiClient } from "@/features/auth/api/client";
import type { Product } from "@/features/product/types";

// Backend returns products with `_id`. We alias to `id` for consistency
// with the rest of the frontend.
type RawProduct = Omit<Product, "id"> & { _id: string; id?: string };

const mapProduct = (raw: RawProduct): Product => {
  const { _id, id, ...rest } = raw;
  return { ...rest, id: id ?? _id };
};

export interface FavoritesResponse {
  productIds: string[];
  products: Product[];
}

export const favoritesApi = {
  list: async (): Promise<FavoritesResponse> => {
    const { data } = await apiClient.get<{
      productIds: string[];
      products: RawProduct[];
    }>("/favorites", { _skipErrorToast: true } as any);
    return {
      productIds: data.productIds,
      products: data.products.map(mapProduct),
    };
  },

  add: async (productId: string): Promise<{ productIds: string[] }> => {
    const { data } = await apiClient.post<{ productIds: string[] }>(
      `/favorites/${productId}`,
      undefined,
      { _skipErrorToast: true } as any,
    );
    return data;
  },

  remove: async (productId: string): Promise<{ productIds: string[] }> => {
    const { data } = await apiClient.delete<{ productIds: string[] }>(
      `/favorites/${productId}`,
      { _skipErrorToast: true } as any,
    );
    return data;
  },
};
