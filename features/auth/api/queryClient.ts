import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      // Serve cached data for 5 min without a refetch.
      staleTime: 1000 * 60 * 5,
      // Keep entries in memory 24h so they survive long enough to be
      // persisted to AsyncStorage (the persister only dehydrates what's
      // still in the cache).
      gcTime: 1000 * 60 * 60 * 24,
      // Use cache first and don't throw when offline — lets persisted
      // catalog data render with the backend unreachable.
      networkMode: "offlineFirst",
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
      // Mutations (cart, checkout, coupon) should still surface failure
      // when offline rather than silently queueing.
      networkMode: "online",
    },
  },
});
