This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Code quality

Use Node.js 24 and install dependencies with `npm ci`.

| Command                | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run check`        | Generate Next.js route types, type-check, lint, and verify formatting   |
| `npm run lint`         | Run ESLint; any warning or error fails the check                        |
| `npm run lint:fix`     | Apply safe ESLint fixes and report remaining issues                     |
| `npm run format`       | Format supported files with Prettier                                    |
| `npm run format:check` | Check formatting without changing files                                 |
| `npm run typecheck`    | Generate Next.js route types and run TypeScript without emitting output |

ESLint combines the core recommended rules, Next.js Core Web Vitals (including React,
Hooks, and React Compiler checks), and TypeScript's recommended type-aware rules.
It catches explicit `any`, unsafe values, unhandled or misused promises, unused code,
non-null assertions, incomplete union switches, and common accessibility mistakes.
Use type-only imports for types. Prefix intentionally unused parameters or caught
errors with `_`. Only `console.warn` and `console.error` are allowed.

Maintainability limits fail linting:

| Rule                                               | Limit |
| -------------------------------------------------- | ----- |
| Lines per file                                     | 400   |
| Lines per function, including components and IIFEs | 100   |
| Cyclomatic complexity per function                 | 15    |
| Block nesting depth                                | 4     |
| Parameters per function                            | 4     |
| Nested callbacks                                   | 3     |

Line counts exclude blank lines and comments. Nested ternaries, unnecessary boolean
ternaries, redundant `else` after `return`, and duplicate imports are also rejected.
Split large components by responsibility, extract cohesive helpers, and prefer guard
clauses. Use an options object when parameters describe one operation. These are team
guardrails, not a reason to compress code or split functions at arbitrary lines.
Adjust a threshold deliberately if real project requirements justify it.

Prettier owns formatting: two spaces, double quotes, semicolons, trailing commas,
a 100-column target, and LF line endings. `eslint-config-prettier` is applied last
to disable conflicting lint rules. Prettier is pinned to keep formatting consistent
between installations. Generated output and the npm lockfile are excluded from
formatting; CLI-maintained `AGENTS.md` is also left untouched.

Install the recommended VS Code extensions when prompted to enable formatting and
ESLint fixes on save. Other editors can use the checked-in EditorConfig and Prettier
configuration. GitHub Actions runs `npm run check` for pushes and pull requests.
The workflow uses read-only repository permissions. To enforce it before merging,
make the `check` job a required status check in the repository's branch protection settings.

For a necessary rule exception, use a narrow ESLint disable comment with a reason.
Unused disable comments fail linting. Keep the separate production build check
(`npm run build`) in your deployment pipeline.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
