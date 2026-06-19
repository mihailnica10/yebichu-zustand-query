import { useRef, useCallback } from "react";
import { useSyncExternalStore } from "use-sync-external-store/shim";
import { MutationObserver } from "@tanstack/query-core";
import { getQueryStore } from "./query-store";
import type { MutationOptions, MutationResult } from "./types";

export function useMutation<
  TData = unknown,
  TError = Error,
  TVariables = unknown
>(
  options: MutationOptions<TData, TError, TVariables>
): MutationResult<TData, TError, TVariables> {
  const client = getQueryStore().getState().client;

  if (!client) throw new Error("useMutation requires a QueryClient to be set via setClient()");

  const observerRef = useRef<MutationObserver<TData, TError, TVariables> | null>(null);

  if (!observerRef.current) {
    observerRef.current = new MutationObserver(client, options as any);
  }

  const subscribe = useCallback((callback: () => void) => {
    return observerRef.current!.subscribe(callback);
  }, []);

  const getSnapshot = useCallback(() => {
    return observerRef.current!.getCurrentResult() as any;
  }, []);

  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const mutate = useCallback(
    (variables: TVariables) => {
      return observerRef.current!.mutate(variables) as Promise<TData>;
    },
    []
  );

  return {
    ...state,
    mutate,
    mutateAsync: mutate,
    reset: () => observerRef.current!.reset(),
  } as MutationResult<TData, TError, TVariables>;
}
