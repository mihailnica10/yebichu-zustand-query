import { createQueryClient } from "./create-query-client";
import type { QueryClientOptions } from "./types";

export function createServerQueryClient(options?: QueryClientOptions) {
  return createQueryClient({
    ...options,
    defaultOptions: {
      ...options?.defaultOptions,
      queries: {
        ...options?.defaultOptions?.queries,
        staleTime: 0,
        gcTime: 1000 * 60 * 5,
      },
    },
  } as any);
}
