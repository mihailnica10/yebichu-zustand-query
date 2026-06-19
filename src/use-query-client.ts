import { getQueryStore } from "./query-store";

export function useQueryClient() {
  const client = getQueryStore().getState().client;
  if (!client) {
    throw new Error("QueryClient not initialized. Call setClient() first or pass client to createQueryStore().");
  }
  return client;
}

export function useQueryClientActions() {
  const store = getQueryStore().getState();
  return {
    invalidateQueries: store.invalidateQueries,
    resetQueries: store.resetQueries,
    cancelQueries: store.cancelQueries,
    setQueryData: store.setQueryData,
  };
}
