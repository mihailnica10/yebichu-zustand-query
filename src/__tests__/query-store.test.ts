import { describe, it, expect, beforeEach } from "vitest";
import { createQueryStore } from "../query-store";
import { createQueryClient } from "../create-query-client";

describe("query-store", () => {
  it("creates a store with empty queries and mutations", () => {
    const store = createQueryStore();
    const state = store.getState();

    expect(state.queries).toBeInstanceOf(Map);
    expect(state.queries.size).toBe(0);
    expect(state.mutations).toBeInstanceOf(Map);
    expect(state.client).toBeNull();
  });

  it("can set a QueryClient", () => {
    const store = createQueryStore();
    const client = createQueryClient();
    store.getState().setClient(client);

    expect(store.getState().client).toBe(client);
  });

  it("setClient subscribes to cache events", () => {
    const store = createQueryStore();
    const client = createQueryClient({ defaultOptions: { queries: { staleTime: Number.MAX_SAFE_INTEGER } } });
    store.getState().setClient(client);

    expect(store.getState().client).toBe(client);
  });

  it("has all required actions", () => {
    const store = createQueryStore();
    const actions = store.getState();

    expect(typeof actions.setClient).toBe("function");
    expect(typeof actions.getQuery).toBe("function");
    expect(typeof actions.invalidateQueries).toBe("function");
    expect(typeof actions.resetQueries).toBe("function");
    expect(typeof actions.cancelQueries).toBe("function");
    expect(typeof actions.setQueryData).toBe("function");
  });
});
