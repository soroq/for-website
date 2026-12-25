import { lazy, type ComponentType } from "react";

import { isOperatorRoute } from "@/shared/pageTypes";

// The three hosts share one entry point. Load only the current site's UI.
export const NotFound = lazy(() => import("@/shared/NotFound"));
export const LandingPage = lazy(() => import("@/landing/LandingPage"));
export const OperatorConsolePage = lazy(async () => ({
  default: (await import("@/console/OperatorConsolePage")).OperatorConsolePage,
}));
export const DocsHome = lazy(async () => ({
  default: (await import("@/docs/docs")).DocsHome,
}));

export type Surface = "marketing" | "docs" | "console";

export type RouteEntry = {
  path: string;
  htmlEntry: string;
  surface: Surface;
  component: ComponentType<any> | null;
};

// Single source of truth for the build inputs (see vite.config.ts). Three
// entrypoints exist: the shared App (`src/main.tsx`) for the landing page, the docs
// home and the console; the docs system (`src/docs/main.tsx`) for the docs content
// pages, which render through DocsLayout and never touch App; and cli-login
// (`src/cli-login/main.tsx`). `component: null` marks entries that App does not
// resolve. The clean URL for each docs page drops `.html` (vercel.json rewrites
// `/getting-started` -> `/getting-started.html`, etc.).
export const routes: RouteEntry[] = [
  { path: "/", htmlEntry: "index.html", surface: "marketing", component: LandingPage },
  { path: "/404.html", htmlEntry: "404.html", surface: "marketing", component: NotFound },
  { path: "/operator.html", htmlEntry: "operator.html", surface: "console", component: OperatorConsolePage },
  // Docs content pages: own entry (src/docs/main.tsx) -> DocsLayout.
  { path: "/what-is-soroq.html", htmlEntry: "what-is-soroq.html", surface: "docs", component: null },
  { path: "/before-you-begin.html", htmlEntry: "before-you-begin.html", surface: "docs", component: null },
  { path: "/getting-started.html", htmlEntry: "getting-started.html", surface: "docs", component: null },
  { path: "/installation.html", htmlEntry: "installation.html", surface: "docs", component: null },
  { path: "/authentication.html", htmlEntry: "authentication.html", surface: "docs", component: null },
  { path: "/cli.html", htmlEntry: "cli.html", surface: "docs", component: null },
  { path: "/soroq-yaml-reference.html", htmlEntry: "soroq-yaml-reference.html", surface: "docs", component: null },
  { path: "/compatibility-limitations.html", htmlEntry: "compatibility-limitations.html", surface: "docs", component: null },
  { path: "/security-model.html", htmlEntry: "security-model.html", surface: "docs", component: null },
  { path: "/product-status.html", htmlEntry: "product-status.html", surface: "docs", component: null },
  { path: "/android-quickstart.html", htmlEntry: "android-quickstart.html", surface: "docs", component: null },
  { path: "/ios-quickstart.html", htmlEntry: "ios-quickstart.html", surface: "docs", component: null },
  { path: "/troubleshooting.html", htmlEntry: "troubleshooting.html", surface: "docs", component: null },
  { path: "/cli-login.html", htmlEntry: "cli-login.html", surface: "console", component: null },
];

export type ResolvedRoute =
  | { kind: "home" }
  | { kind: "not-found" }
  | { kind: "docs-home" }
  | { kind: "console" };

// The docs host. Vercel rewrites clean paths transparently, so on BOTH hosts
// `window.location.pathname === "/"` at the root — the ONLY way to tell the two
// experiences apart client-side is the hostname.
export const DOCS_HOST = "docs.soroq.dev";
export const CONSOLE_HOST = "console.soroq.dev";

export function isDocsHost(hostname?: string): boolean {
  return hostname === DOCS_HOST;
}

export function isConsoleHost(hostname?: string): boolean {
  return hostname === CONSOLE_HOST;
}

// The console has its own path on every host, so previews work. The root ("/") is
// told apart by hostname: docs host -> docs home, console host -> console, else
// the landing page. The docs content pages have their own entry and never get here.
export function resolveRoute(pathname: string, hostname?: string): ResolvedRoute {
  if (isOperatorRoute(pathname)) {
    return { kind: "console" };
  }

  if (pathname === "/docs" || pathname === "/docs/") return { kind: "docs-home" };
  if (pathname !== "/" && pathname !== "/index.html") return { kind: "not-found" };
  if (isConsoleHost(hostname)) return { kind: "console" };
  if (isDocsHost(hostname)) return { kind: "docs-home" };
  return { kind: "home" };
}
