import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Starts the production server (from `next build`) once for all tests.
    globalSetup: ["tests/global-setup.ts"],
    testTimeout: 15_000,
  },
});
