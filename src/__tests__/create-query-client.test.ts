import { describe, it, expect } from "vitest";
import { createQueryClient } from "../create-query-client";

describe("createQueryClient", () => {
  it("creates a QueryClient instance", () => {
    const client = createQueryClient();
    expect(typeof client.fetchQuery).toBe("function");
    expect(typeof client.getQueryCache).toBe("function");
    expect(typeof client.getMutationCache).toBe("function");
    expect(typeof client.invalidateQueries).toBe("function");
    expect(typeof client.resetQueries).toBe("function");
  });

  it("accepts options", () => {
    const client = createQueryClient({
      defaultOptions: {
        queries: { staleTime: 10_000 },
        mutations: { retry: 0 },
      },
    });

    expect(typeof client).toBe("object");
  });
});
