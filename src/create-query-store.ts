import type { QueryClient } from "@tanstack/query-core";
import { createQueryStore as createBaseStore } from "./query-store";

export function createQueryStore(client?: QueryClient) {
  const store = createBaseStore(client);
  return store;
}
