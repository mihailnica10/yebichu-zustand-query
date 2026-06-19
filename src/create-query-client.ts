import { QueryClient } from "@tanstack/query-core";
import type { QueryClientOptions } from "./types";

export function createQueryClient(options?: QueryClientOptions): QueryClient {
  return new QueryClient(options);
}
