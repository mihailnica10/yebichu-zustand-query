import type { QueryClient } from "@tanstack/query-core";

export interface DevToolsPlugin {
  name: string;
  render: React.ReactNode;
  icon?: React.ReactNode;
}

export interface CreateDevToolsPluginOptions {
  panelProps?: Record<string, unknown>;
  buttonProps?: Record<string, unknown>;
}

export function createQueryDevToolsPlugin(
  client: QueryClient,
  options?: CreateDevToolsPluginOptions
): DevToolsPlugin {
  let React: any;
  let ReactQueryDevtoolsPanel: any;

  try {
    React = require("react");
    ReactQueryDevtoolsPanel = require("@tanstack/react-query-devtools").ReactQueryDevtoolsPanel;
  } catch {
    throw new Error(
      "@tanstack/react-query-devtools is required for DevTools. " +
      "Install it as a dev dependency: npm install @tanstack/react-query-devtools"
    );
  }

  return {
    name: "React Query",
    render: React.createElement(ReactQueryDevtoolsPanel, {
      queryClient: client,
      ...options?.panelProps,
    }),
  };
}
