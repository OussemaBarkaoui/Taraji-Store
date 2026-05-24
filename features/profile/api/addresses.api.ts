import { apiClient } from "@/features/auth/api/client";
import type { Address, AddressInput } from "../types";

/**
 * Saved shipping addresses, scoped to the authenticated user.
 *
 * Endpoint shape (see docs/backend-addresses-spec.md):
 *   GET    /users/me/addresses          → Address[]
 *   POST   /users/me/addresses          → Address (created)
 *   PATCH  /users/me/addresses/:id      → Address (updated)
 *   DELETE /users/me/addresses/:id      → Address[] (remaining)
 */
export const addressesApi = {
  list: async (): Promise<Address[]> => {
    const { data } = await apiClient.get<{ items: Address[] }>(
      "/users/me/addresses",
    );
    return data.items;
  },

  create: async (input: AddressInput): Promise<Address> => {
    const { data } = await apiClient.post<Address>(
      "/users/me/addresses",
      input,
    );
    return data;
  },

  update: async (id: string, input: AddressInput): Promise<Address> => {
    const { data } = await apiClient.patch<Address>(
      `/users/me/addresses/${id}`,
      input,
    );
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/me/addresses/${id}`);
  },
};
