import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/devtools/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ["zustand", "@tanstack/query-core", "@tanstack/react-query", "react", "use-sync-external-store"],
  treeshake: true,
});
