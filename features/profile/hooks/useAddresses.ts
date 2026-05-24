import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ApiError } from "@/features/auth/api/client";
import { useAuthStore } from "@/features/auth/store/authStore";
import { addressesApi } from "../api/addresses.api";
import type { AddressInput } from "../types";

export const addressKeys = {
  all: ["addresses"] as const,
};

const skipRetryOn4xx = (failureCount: number, error: unknown) => {
  if (error instanceof ApiError) {
    if (error.status && error.status >= 400 && error.status < 500) {
      return false;
    }
  }
  return failureCount < 1;
};

export const useAddresses = () => {
  const hasToken = useAuthStore((s) => Boolean(s.accessToken));
  return useQuery({
    queryKey: addressKeys.all,
    queryFn: () => addressesApi.list(),
    enabled: hasToken,
    staleTime: 1000 * 60,
    retry: skipRetryOn4xx,
  });
};

export const useCreateAddress = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: AddressInput) => addressesApi.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: addressKeys.all }),
  });
};

export const useUpdateAddress = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: AddressInput }) =>
      addressesApi.update(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: addressKeys.all }),
  });
};

export const useDeleteAddress = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => addressesApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: addressKeys.all }),
  });
};
