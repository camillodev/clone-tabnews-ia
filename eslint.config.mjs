import js from "@eslint/js";
import eslintComments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import boundaries from "eslint-plugin-boundaries";
import noSecrets from "eslint-plugin-no-secrets";
import security from "eslint-plugin-security";
import sonarjs from "eslint-plugin-sonarjs";

/*
 * Guardrails: every rule below is an error, never a warning, so lint is an
 * objective pass/fail gate. Do not silence a rule with an eslint-disable
 * comment unless the comment says why (enforced by eslint-comments).
 */

const TS_FILES = ["**/*.{ts,tsx,mts,cts}"];

// File categories used to enforce layer boundaries (eslint-plugin-boundaries).
const PAGE_FILE_NAMES =
  "page|layout|template|loading|error|global-error|not-found|default|route";
// Route files of the App Router: they compose UI and may load data.
const ROUTE_FILES = [
  `app/**/{${PAGE_FILE_NAMES.replaceAll("|", ",")}}.{ts,tsx}`,
];
// Reusable UI. Client Components live here.
const COMPONENT_FILES = [
  `app/**/!(${PAGE_FILE_NAMES}).tsx`,
  "components/**/*.{ts,tsx}",
];
// Data access and integrations (external APIs, database, file system).
const INFRA_FILES = [
  `app/**/!(${PAGE_FILE_NAMES}).ts`,
  "infra/**/*.ts",
  "lib/**/*.ts",
  "models/**/*.ts",
];

// Type-system shortcuts. Shared by every block that sets no-restricted-syntax,
// because a later block replaces the whole option list of an earlier one.
const TYPE_SHORTCUTS = [
  {
    selector: "TSAsExpression > TSAnyKeyword",
    message:
      "Do not cast to any: it turns off type checking. Describe the real type, or narrow `unknown` with a type guard.",
  },
  {
    selector:
      "TSAsExpression[expression.type='TSAsExpression'][expression.typeAnnotation.type='TSUnknownKeyword']",
    message:
      "Double casting (`as unknown as T`) hides a type error. Fix the types at the source or validate the value at runtime.",
  },
];

const architecture = {
  plugins: { boundaries },
  settings: {
    "boundaries/files": [
      ...ROUTE_FILES.map((pattern) => ({ pattern, category: "route" })),
      ...COMPONENT_FILES.map((pattern) => ({ pattern, category: "component" })),
      ...INFRA_FILES.map((pattern) => ({ pattern, category: "infra" })),
    ],
  },
  rules: {
    "boundaries/dependencies": [
      "error",
      {
        default: "allow",
        policies: [
          {
            from: { file: { categories: "component" } },
            disallow: { to: { file: { categories: "infra" } } },
            message:
              "UI components must not import infrastructure (data access, external APIs). Load the data in a route (page/layout, a Server Component) and pass it to the component as props.",
          },
          {
            from: { file: { categories: "component" } },
            disallow: { to: { file: { categories: "route" } } },
            message:
              "Components must not import route files (page/layout/route). Move the shared code into a component or an infra module and import that instead.",
          },
          {
            from: { file: { categories: "infra" } },
            disallow: { to: { file: { categories: ["route", "component"] } } },
            message:
              "Infrastructure must not depend on UI. Keep data access free of React and route code; return plain data and let routes render it.",
          },
        ],
      },
    ],
  },
};

// Components may become Client Components and end up in the browser bundle.
const componentRestrictions = {
  files: COMPONENT_FILES,
  rules: {
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "server-only",
            message:
              "A component may run on the client. Put server-only code in an infra module and call it from a route (Server Component).",
          },
        ],
        patterns: [
          {
            group: ["node:*", "fs", "fs/*", "path", "child_process", "crypto"],
            message:
              "Node.js built-ins do not exist in the browser. Move this logic to an infra module used by a route (Server Component).",
          },
        ],
      },
    ],
    "no-restricted-syntax": [
      "error",
      ...TYPE_SHORTCUTS,
      {
        selector: "CallExpression[callee.name='fetch']",
        message:
          "Components must not call fetch directly. Put the request in an infra module (like app/tabnews.ts), call it from a route and pass the result down as props.",
      },
      {
        selector:
          "MemberExpression[object.object.name='process'][object.property.name='env'][property.name!=/^NEXT_PUBLIC_/]",
        message:
          "Server environment variables are not available in Client Components and must not leak to the browser. Read them in an infra module or route; only NEXT_PUBLIC_* variables may be used here.",
      },
    ],
  },
};

const complexity = {
  plugins: { sonarjs },
  rules: {
    complexity: ["error", 10],
    "max-depth": ["error", 3],
    "max-lines-per-function": [
      "error",
      { max: 80, skipBlankLines: true, skipComments: true },
    ],
    "max-params": ["error", 3],
    "max-nested-callbacks": ["error", 3],
    ...sonarjs.configs.recommended.rules,
    "sonarjs/cognitive-complexity": ["error", 10],
    "sonarjs/expression-complexity": ["error", { max: 3 }],
    "sonarjs/no-duplicate-string": ["error", { threshold: 3 }],
    "sonarjs/no-identical-functions": "error",
  },
};

const securityRules = {
  plugins: { security, "no-secrets": noSecrets },
  rules: {
    ...security.configs.recommended.rules,
    "no-secrets/no-secrets": ["error", { tolerance: 4.2 }],
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error",
    "no-script-url": "error",
    "react/no-danger": "error",
    "react/no-danger-with-children": "error",
    "react/jsx-no-script-url": "error",
    "react/jsx-no-target-blank": "error",
  },
};

const imports = {
  rules: {
    "import/no-cycle": ["error", { ignoreExternal: true }],
    "import/no-self-import": "error",
    "import/no-duplicates": "error",
    "import/no-useless-path-segments": "error",
    "import/first": "error",
    "import/newline-after-import": "error",
    "import/order": [
      "error",
      {
        groups: [
          "builtin",
          "external",
          "internal",
          ["parent", "sibling", "index"],
          "type",
        ],
        pathGroups: [{ pattern: "@/**", group: "internal" }],
        "newlines-between": "never",
        alphabetize: { order: "asc", caseInsensitive: true },
      },
    ],
  },
};

const typescript = {
  files: TS_FILES,
  languageOptions: {
    parserOptions: {
      projectService: true,
      tsconfigRootDir: import.meta.dirname,
    },
  },
  rules: {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-non-null-assertion": "error",
    "@typescript-eslint/ban-ts-comment": [
      "error",
      {
        "ts-expect-error": "allow-with-description",
        "ts-ignore": true,
        "ts-nocheck": true,
        "ts-check": false,
        minimumDescriptionLength: 10,
      },
    ],
    "@typescript-eslint/no-floating-promises": "error",
    "@typescript-eslint/no-misused-promises": "error",
    "@typescript-eslint/await-thenable": "error",
    "@typescript-eslint/require-await": "error",
    "@typescript-eslint/return-await": ["error", "in-try-catch"],
    "@typescript-eslint/no-unsafe-assignment": "error",
    "@typescript-eslint/no-unsafe-argument": "error",
    "@typescript-eslint/no-unsafe-call": "error",
    "@typescript-eslint/no-unsafe-member-access": "error",
    "@typescript-eslint/no-unsafe-return": "error",
    "@typescript-eslint/no-unnecessary-type-assertion": "error",
    "@typescript-eslint/switch-exhaustiveness-check": "error",
    "no-restricted-syntax": ["error", ...TYPE_SHORTCUTS],
  },
};

const reactRules = {
  rules: {
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "error",
  },
};

const tests = {
  files: ["tests/**/*.test.ts"],
  plugins: { vitest },
  rules: {
    ...vitest.configs.recommended.rules,
    "vitest/consistent-test-it": ["error", { fn: "it" }],
    "vitest/no-focused-tests": "error",
    "vitest/no-disabled-tests": "error",
  },
};

const lintDiscipline = {
  linterOptions: { reportUnusedDisableDirectives: "error" },
  rules: {
    "@eslint-community/eslint-comments/require-description": "error",
    "@eslint-community/eslint-comments/no-unlimited-disable": "error",
    "@eslint-community/eslint-comments/no-unused-disable": "error",
    "@eslint-community/eslint-comments/disable-enable-pair": [
      "error",
      { allowWholeFile: true },
    ],
    "no-console": ["error", { allow: ["warn", "error"] }],
    eqeqeq: ["error", "always"],
  },
};

// Raise every "warn" coming from shared configs to "error".
function warningsAsErrors(configs) {
  const toError = (setting) => {
    if (setting === "warn" || setting === 1) return "error";
    if (Array.isArray(setting) && (setting[0] === "warn" || setting[0] === 1)) {
      return ["error", ...setting.slice(1)];
    }
    return setting;
  };
  return configs.map((config) =>
    config.rules
      ? {
          ...config,
          rules: Object.fromEntries(
            Object.entries(config.rules).map(([name, setting]) => [
              name,
              toError(setting),
            ]),
          ),
        }
      : config,
  );
}

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  eslintComments.recommended,
  complexity,
  securityRules,
  imports,
  reactRules,
  typescript,
  architecture,
  componentRestrictions,
  tests,
  lintDiscipline,
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default warningsAsErrors(eslintConfig);
