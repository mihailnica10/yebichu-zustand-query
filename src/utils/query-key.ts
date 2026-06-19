import type { QueryKey } from "@tanstack/query-core";

export function hashQueryKey(queryKey: QueryKey): string {
  return JSON.stringify(queryKey);
}

export function queryKeyToString(queryKey: QueryKey): string {
  if (typeof queryKey === "string") return queryKey;
  if (Array.isArray(queryKey)) return JSON.stringify(queryKey);
  return String(queryKey);
}
