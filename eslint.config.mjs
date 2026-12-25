import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import globals from "globals";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
    globalIgnores([
        ".next/**",
        "out/**",
        "build/**",
        "dist/**",
        "coverage/**",
        ".vercel/**",
        "next-env.d.ts",
    ]),
    {
        files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
        extends: [js.configs.recommended],
        plugins: { "@stylistic": stylistic },
        linterOptions: {
            reportUnusedDisableDirectives: "error",
        },
        rules: {
            eqeqeq: ["error", "always", { null: "ignore" }],
            "no-console": ["error", { allow: ["warn", "error"] }],
            "no-debugger": "error",
            "no-alert": "error",
            "no-var": "error",
            "prefer-const": "error",
            "object-shorthand": "error",
            "max-lines": ["error", { max: 400, skipBlankLines: true, skipComments: true }],
            "max-lines-per-function": [
                "error",
                { max: 100, skipBlankLines: true, skipComments: true, IIFEs: true },
            ],
            complexity: ["error", { max: 15 }],
            "max-depth": ["error", 4],
            "max-params": ["error", 4],
            "max-nested-callbacks": ["error", 3],
            "no-nested-ternary": "error",
            "no-else-return": ["error", { allowElseIf: false }],
            "no-unneeded-ternary": "error",
            "@stylistic/padding-line-between-statements": [
                "error",
                // Keep directives and imports separate from the implementation.
                { blankLine: "always", prev: "directive", next: "*" },
                { blankLine: "any", prev: "directive", next: "directive" },
                { blankLine: "always", prev: "import", next: "*" },
                { blankLine: "any", prev: "import", next: "import" },
                // Separate declarations and control-flow sections, including arrow components.
                {
                    blankLine: "always",
                    prev: [
                        "function",
                        "class",
                        "type",
                        "interface",
                        "export",
                        "block-like",
                        "multiline-const",
                        "multiline-let",
                    ],
                    next: "*",
                },
                {
                    blankLine: "always",
                    prev: "*",
                    next: [
                        "function",
                        "class",
                        "type",
                        "interface",
                        "export",
                        "block-like",
                        "multiline-const",
                        "multiline-let",
                        "return",
                    ],
                },
                // Keep overload signatures together with their implementation.
                {
                    blankLine: "any",
                    prev: "function-overload",
                    next: ["function-overload", "function"],
                },
            ],
        },
    },
    ...nextVitals,
    {
        files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
        rules: {
            "import/no-duplicates": ["error", { "prefer-inline": true }],
            "import/newline-after-import": ["error", { count: 1 }],
        },
    },
    {
        files: ["**/*.{js,jsx,mjs,cjs}"],
        languageOptions: { globals: globals.node },
    },
    {
        files: ["**/*.{ts,tsx,mts,cts}"],
        extends: [tseslint.configs.recommendedTypeChecked],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            "@typescript-eslint/consistent-type-imports": [
                "error",
                { prefer: "type-imports", fixStyle: "inline-type-imports" },
            ],
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    args: "all",
                    argsIgnorePattern: "^_",
                    caughtErrors: "all",
                    caughtErrorsIgnorePattern: "^_",
                    ignoreRestSiblings: true,
                },
            ],
            "@typescript-eslint/no-non-null-assertion": "error",
            "@typescript-eslint/switch-exhaustiveness-check": "error",
        },
    },
    {
        files: ["**/*.{jsx,tsx}"],
        rules: {
            "react/jsx-no-target-blank": "error",
            "jsx-a11y/anchor-has-content": "error",
            "jsx-a11y/anchor-is-valid": "error",
            "jsx-a11y/click-events-have-key-events": "error",
            "jsx-a11y/interactive-supports-focus": "error",
            "jsx-a11y/label-has-associated-control": "error",
            "jsx-a11y/no-static-element-interactions": "error",
        },
    },
    // Keep last: formatting belongs to Prettier, not ESLint.
    prettier,
]);

export default eslintConfig;
