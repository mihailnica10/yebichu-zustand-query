import type {
  QueryClient,
  QueryCache,
  MutationCache,
  QueryObserver,
  MutationObserver,
  Query,
  Mutation,
  QueryKey,
} from "@tanstack/query-core";

export interface QueryClientOptions {
  queryCache?: QueryCache;
  mutationCache?: MutationCache;
  defaultOptions?: {
    queries?: Partial<QueryOptions>;
    mutations?: Partial<MutationOptions>;
  };
}

export interface QueryOptions<TData = unknown, TError = Error> {
  queryKey: QueryKey;
  queryFn: () => Promise<TData>;
  enabled?: boolean;
  staleTime?: number;
  gcTime?: number;
  refetchOnWindowFocus?: boolean | "always";
  refetchOnMount?: boolean | "always";
  refetchOnReconnect?: boolean | "always";
  retry?: boolean | number | ((failureCount: number, error: TError) => boolean);
  retryDelay?: number;
}

export interface MutationOptions<TData = unknown, TError = Error, TVariables = unknown> {
  mutationKey?: QueryKey;
  mutationFn: (variables: TVariables) => Promise<TData>;
  onMutate?: (variables: TVariables) => void | Promise<void>;
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
  onError?: (error: TError, variables: TVariables) => void | Promise<void>;
  onSettled?: (data: TData | undefined, error: TError | null, variables: TVariables) => void | Promise<void>;
  retry?: boolean | number;
}

export interface QueryResult<TData, TError> {
  data: TData | undefined;
  error: TError | null;
  status: "pending" | "error" | "success" | "idle";
  fetchStatus: "fetching" | "paused" | "idle";
  isLoading: boolean;
  isFetching: boolean;
  isSuccess: boolean;
  isError: boolean;
  isStale: boolean;
  dataUpdatedAt: number;
  errorUpdatedAt: number;
  refetch: (options?: { throwOnError?: boolean }) => Promise<TData>;
}

export interface MutationResult<TData, TError, TVariables> {
  data: TData | undefined;
  error: TError | null;
  status: "pending" | "error" | "success" | "idle";
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  mutate: (variables: TVariables) => void;
  mutateAsync: (variables: TVariables) => Promise<TData>;
  reset: () => void;
}

export interface QueryEntry {
  queryHash: string;
  queryKey: QueryKey;
  state: {
    data: unknown;
    error: Error | null;
    status: "pending" | "error" | "success" | "idle";
    fetchStatus: "fetching" | "paused" | "idle";
    dataUpdatedAt: number;
  };
  observers: number;
}

export interface MutationEntry {
  mutationHash: string;
  mutationKey: QueryKey | undefined;
  state: {
    data: unknown;
    error: Error | null;
    status: "pending" | "error" | "success" | "idle";
    variables: unknown;
    submittedAt: number;
  };
}

export interface QueryState {
  queries: Map<string, QueryEntry>;
  mutations: Map<string, MutationEntry>;
  client: QueryClient | null;
}

export interface QueryActions {
  setClient: (client: QueryClient) => void;
  getQuery: (queryHash: string) => QueryEntry | undefined;
  invalidateQueries: (queryKey: QueryKey) => void;
  resetQueries: (queryKey?: QueryKey) => void;
  cancelQueries: (queryKey?: QueryKey) => void;
  setQueryData: (queryKey: QueryKey, data: unknown) => void;
}

export type { QueryClient, QueryCache, MutationCache, QueryObserver, MutationObserver, Query, Mutation, QueryKey };
