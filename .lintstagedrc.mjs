import { defineConfig } from "lint-staged/config";

// Code goes through the ESLint guardrails first, then Prettier. Every other
// file only gets Prettier. The globs do not overlap, so two tools never edit
// the same file at the same time.
export default defineConfig({
  "*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}": [
    "eslint --fix --max-warnings=0 --no-warn-ignored",
    "prettier --write",
  ],
  "!(*.js|*.jsx|*.mjs|*.cjs|*.ts|*.tsx|*.mts|*.cts)":
    "prettier --write --ignore-unknown",
});
