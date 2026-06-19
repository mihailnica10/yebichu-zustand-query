import { useEffect, useRef, useCallback } from "react";
import { useSyncExternalStore } from "use-sync-external-store/shim";
import { QueryObserver } from "@tanstack/query-core";
import { getQueryStore } from "./query-store";
import type { QueryOptions, QueryResult } from "./types";

export function useQuery<TData = unknown, TError = Error>(
  options: QueryOptions<TData, TError>
): QueryResult<TData, TError> {
  const store = getQueryStore();
  const client = store.getState().client;

  const observerRef = useRef<QueryObserver<TData, TError> | null>(null);

  if (!client) throw new Error("useQuery requires a QueryClient to be set via setClient()");

  if (!observerRef.current || observerRef.current.options.queryKey !== options.queryKey) {
    observerRef.current = new QueryObserver(client, options as any);
  }

  const subscribe = useCallback((callback: () => void) => {
    return observerRef.current!.subscribe(callback);
  }, []);

  const getSnapshot = useCallback(() => {
    return observerRef.current!.getCurrentResult() as unknown as QueryResult<TData, TError>;
  }, []);

  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    if (!observerRef.current) return;
    observerRef.current.setOptions(options as any);
  }, [options.queryKey, options.enabled, options.staleTime]);

  const refetch = useCallback((opts?: { throwOnError?: boolean }) => {
    return observerRef.current!.refetch(opts as any) as any;
  }, []);

  return {
    ...(state as any),
    refetch,
  };
}
