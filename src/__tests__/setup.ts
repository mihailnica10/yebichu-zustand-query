import { expect, afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import { afterEach as afterEachHooks } from "vitest";

afterEach(() => {
  cleanup();
});
