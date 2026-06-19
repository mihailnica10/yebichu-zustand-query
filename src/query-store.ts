import { createStore } from "zustand/vanilla";
import type { QueryClient, QueryCacheNotifyEvent, MutationCacheNotifyEvent } from "@tanstack/query-core";
import type { QueryState, QueryActions, QueryEntry, MutationEntry } from "./types";

export function createQueryStore(client?: QueryClient) {
  const store = createStore<QueryState & QueryActions>((set, get) => ({
    queries: new Map<string, QueryEntry>(),
    mutations: new Map<string, MutationEntry>(),
    client: null,

    setClient: (c: QueryClient) => {
      const cache = c.getQueryCache();
      const mcache = c.getMutationCache();

      cache.subscribe((event: QueryCacheNotifyEvent) => {
        if (event.type === "observerAdded" || event.type === "observerRemoved") return;
        set((state) => {
          const newQueries = new Map(state.queries);
          const q = event.query;
          if (event.type === "removed") {
            newQueries.delete(q.queryHash);
          } else {
            newQueries.set(q.queryHash, {
              queryHash: q.queryHash,
              queryKey: q.queryKey,
              state: {
                data: q.state.data,
                error: q.state.error,
                status: q.state.status,
                fetchStatus: q.state.fetchStatus,
                dataUpdatedAt: q.state.dataUpdatedAt,
              },
              observers: q.observers?.length ?? 0,
            });
          }
          return { queries: newQueries };
        });
      });

      mcache.subscribe((event: MutationCacheNotifyEvent) => {
        if (event.type === "observerAdded" || event.type === "observerRemoved" || event.type === "observerOptionsUpdated") return;
        const m = event.mutation;
        if (!m) return;
        set((state) => {
          const newMutations = new Map(state.mutations);
          const key = String(m.mutationId);
          if (event.type === "removed") {
            newMutations.delete(key);
          } else {
            newMutations.set(key, {
              mutationHash: key,
              mutationKey: m.options.mutationKey,
              state: {
                data: m.state.data,
                error: m.state.error,
                status: m.state.status,
                variables: m.state.variables,
                submittedAt: m.state.submittedAt,
              },
            });
          }
          return { mutations: newMutations };
        });
      });

      set({ client: c });
    },

    getQuery: (queryHash: string): QueryEntry | undefined => {
      return get().queries.get(queryHash);
    },

    invalidateQueries: (queryKey) => {
      get().client?.invalidateQueries({ queryKey } as any);
    },

    resetQueries: (queryKey) => {
      get().client?.resetQueries({ queryKey } as any);
    },

    cancelQueries: (queryKey) => {
      get().client?.cancelQueries({ queryKey } as any);
    },

    setQueryData: (queryKey, data) => {
      get().client?.setQueryData({ queryKey } as any, data);
    },
  }));

  if (client) {
    store.getState().setClient(client);
  }

  return store;
}

let _queryStore: ReturnType<typeof createQueryStore> | null = null;

export function getQueryStore() {
  if (!_queryStore) {
    _queryStore = createQueryStore();
  }
  return _queryStore;
}
