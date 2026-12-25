import { useMemo, useState, type ComponentType, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Menu,
  BarChart3,
  ChevronRight,
  CircleGauge,
  LayoutGrid,
  LockKeyhole,
  LogIn,
  LogOut,
  Package,
  RadioTower,
  RefreshCcw,
  RotateCcw,
  Search,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";

import { Brand } from "@/shared/Brand";
import { Overlay } from "@/shared/Overlay";
import { CommandBlock, CopyButton } from "@/shared/primitives";
import { ThemeToggle } from "@/shared/ThemeToggle";
import { siteLinks } from "@/shared/siteLinks";
import "@/console/console.css";
import { compareVersionsDesc } from "@/console/model";
import { Button } from "@/components/ui/button";
import type { AnalyticsView, PatchDeliveryRow } from "../analytics";
import type { ApiState, JsonRecord, OperatorTab } from "../types";
import { HEALTH, REASON_EXPLAINED, healthOf, pct, rate, type Health } from "@/console/health";

// THE CONSOLE SHELL.
//
// One question organises every screen: are my updates healthy on real devices? The sidebar shows each
// app's health as a dot, the apps home shows a "delivery pulse" (one square per recent patch, coloured
// by what devices reported), and an app's overview opens on the same verdict the analytics page gives.

export type AppHealth = Health | "loading" | "unknown";

export type AppSummary = {
  id: string;
  name: string;
  platforms: string[];
  owner: string;
  analytics?: ApiState<JsonRecord>;
  view?: AnalyticsView;
  /** No phone opened it in the last 7 days and it has no patches: listed apart, collapsed. */
  inactive?: boolean;
};

export type AppDigest = {
  health: AppHealth;
  verdict: string;
  successRate: number | null;
  booted: number;
  failed: number;
  patches: number;
  releases: number;
  rolledBack: number;
  failing: PatchDeliveryRow[];
  pulse: PatchDeliveryRow[];
};

const PULSE_LENGTH = 24;

export function digestApp(app: Pick<AppSummary, "analytics" | "view">): AppDigest {
  const state = app.analytics;
  const view = app.view;
  const empty: AppDigest = {
    health: "unknown",
    verdict: "",
    successRate: null,
    booted: 0,
    failed: 0,
    patches: 0,
    releases: 0,
    rolledBack: 0,
    failing: [],
    pulse: [],
  };
  if (!state || state.status === "idle" || state.status === "loading" || !view) {
    return { ...empty, health: "loading", verdict: "Checking device reports…" };
  }
  if (view.unavailable) {
    return { ...empty, verdict: "Device reports could not be read" };
  }
  const rows = view.rows;
  const failing = rows.filter((row) => healthOf(row) === "failing");
  const releases = new Set(rows.map((row) => row.releaseId)).size;
  // Oldest on the left, newest on the right: the eye reads a pulse left to right like a timeline.
  const pulse = [...rows]
    .sort((a, b) => a.releaseId.localeCompare(b.releaseId) || a.patchNumber - b.patchNumber)
    .slice(-PULSE_LENGTH);
  const { successfulDevices: booted, failedDevices: failed } = view.totals;
  const health: AppHealth = failing.length
    ? "failing"
    : view.totals.observedPatches
      ? "healthy"
      : "silent";
  const verdict = failing.length
    ? failing.length === 1
      ? `Patch #${failing[0].patchNumber} is failing on ${failing[0].failedDevices} ${failing[0].failedDevices === 1 ? "device" : "devices"}`
      : `${failing.length} patches are failing on devices`
    : view.totals.observedPatches
      ? "All reporting patches are healthy"
      : view.totals.patches
        ? "No device has reported yet"
        : "No updates published yet";
  return {
    health,
    verdict,
    successRate: rate(booted, failed),
    booted,
    failed,
    patches: view.totals.patches,
    releases,
    rolledBack: view.totals.rolledBackPatches,
    failing,
    pulse,
  };
}

const APP_HEALTH_DOT: Record<AppHealth, string> = {
  failing: HEALTH.failing.dot,
  healthy: HEALTH.healthy.dot,
  silent: HEALTH.silent.dot,
  rolledBack: HEALTH.rolledBack.dot,
  loading: "bg-secondary animate-pulse",
  unknown: "bg-card border border-[#b8b8be]",
};

const APP_HEALTH_TEXT: Record<AppHealth, string> = {
  failing: HEALTH.failing.text,
  healthy: "text-foreground",
  silent: "text-muted-foreground",
  rolledBack: "text-muted-foreground",
  loading: "text-muted-foreground",
  unknown: "text-muted-foreground",
};

export function HealthDot({ health, className = "" }: { health: AppHealth; className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-2 shrink-0 rounded-full ${APP_HEALTH_DOT[health]} ${className}`} />;
}

export function platformLabel(platform: string) {
  const p = platform.toLowerCase();
  if (p.includes("ios")) return "iOS";
  if (p.includes("android")) return "Android";
  return platform;
}

function PlatformTags({ platforms }: { platforms: string[] }) {
  if (!platforms.length) return null;
  return (
    <span className="flex shrink-0 gap-1">
      {platforms.map((platform) => (
        <span
          key={platform}
          className="rounded border border-border px-1.5 py-px text-[0.68rem] font-medium text-secondary-foreground"
        >
          {platformLabel(platform)}
        </span>
      ))}
    </span>
  );
}

/** One square per recent patch. Hover names the patch; the legend lives on the analytics page. */
export function DeliveryPulse({ rows, size = "md" }: { rows: PatchDeliveryRow[]; size?: "sm" | "md" }) {
  const cell = size === "sm" ? "h-3 w-2" : "h-5 w-2.5";
  if (!rows.length) {
    return <p className="text-xs text-muted-foreground">No patches yet</p>;
  }
  return (
    <div className="flex flex-wrap items-end gap-[3px]" role="img" aria-label={`${rows.length} recent patches by device health`}>
      {rows.map((row) => {
        const h = healthOf(row);
        return (
          <span
            key={row.patchId}
            title={`#${row.patchNumber} · ${row.releaseId} · ${HEALTH[h].label}`}
            className={`${cell} rounded-[2px] border ${HEALTH[h].block}`}
          />
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------
// Sidebar

type NavItem = { key: OperatorTab; label: string; icon: ComponentType<{ className?: string }> };

const APP_NAV: NavItem[] = [
  { key: "overview", label: "Overview", icon: CircleGauge },
  { key: "analytics", label: "Device health", icon: Activity },
  { key: "releases", label: "Releases", icon: Package },
  { key: "patches", label: "Patches", icon: RadioTower },
  { key: "rollback", label: "Roll back", icon: RotateCcw },
];

const WORKSPACE_NAV: NavItem[] = [
  { key: "ownership", label: "Access", icon: LockKeyhole },
  { key: "developer", label: "CLI setup", icon: TerminalSquare },
  { key: "billing", label: "Plan", icon: BarChart3 },
  { key: "trust", label: "Security", icon: ShieldCheck },
];

const APP_TABS = new Set<OperatorTab>(["overview", "analytics", "releases", "patches", "health", "rollback"]);

export function isAppTab(tab: OperatorTab) {
  return APP_TABS.has(tab);
}

function NavButton({ item, active, onClick }: { item: NavItem; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={`focus-ring flex w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition ${
        active ? "bg-accent font-medium text-brand" : "text-secondary-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Icon className="size-4 shrink-0" />
      <span className="truncate">{item.label}</span>
    </button>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="px-2.5 pb-1.5 pt-5 text-xs font-medium text-muted-foreground">{children}</p>;
}

function AppNavItem({
  app,
  selected,
  health,
  activeAppTab,
  onSelectApp,
  onSelectTab,
}: {
  app: AppSummary;
  selected: boolean;
  health: AppHealth;
  activeAppTab: OperatorTab;
  onSelectApp: (appId: string) => void;
  onSelectTab: (tab: OperatorTab) => void;
}) {
  return (
    <li className="min-w-0">
      <button
        type="button"
        aria-current={selected ? "true" : undefined}
        onClick={() => onSelectApp(app.id)}
        title={app.name !== app.id ? `${app.name} (${app.id})` : app.id}
        className={`focus-ring flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm transition ${
          selected ? "bg-secondary font-medium text-foreground" : "text-secondary-foreground hover:bg-muted hover:text-foreground"
        }`}
      >
        <HealthDot health={health} />
        <span className="min-w-0 flex-1 truncate">{app.name}</span>
        {app.platforms.length ? (
          <span className="shrink-0 text-[0.68rem] text-muted-foreground">{app.platforms.map(platformLabel).join(" · ")}</span>
        ) : null}
      </button>
      {selected ? (
        <div className="mb-1 ml-[0.8rem] mt-0.5 grid min-w-0 gap-px border-l border-border pl-2">
          {APP_NAV.map((item) => (
            <NavButton key={item.key} item={item} active={activeAppTab === item.key} onClick={() => onSelectTab(item.key)} />
          ))}
        </div>
      ) : null}
    </li>
  );
}

export function ConsoleSidebar({
  apps,
  appHealth,
  selectedAppId,
  operatorTab,
  operatorEmail,
  signedIn,
  configReady,
  onGoHome,
  onSelectApp,
  onSelectTab,
  onSignIn,
  onSignOut,
}: {
  apps: AppSummary[];
  appHealth: Record<string, AppHealth>;
  selectedAppId: string;
  operatorTab: OperatorTab;
  operatorEmail: string;
  signedIn: boolean;
  configReady: boolean;
  onGoHome: () => void;
  onSelectApp: (appId: string) => void;
  onSelectTab: (tab: OperatorTab) => void;
  onSignIn: () => void;
  onSignOut: () => void;
}) {
  const homeActive = !selectedAppId && isAppTab(operatorTab);
  const activeAppTab = operatorTab === "health" ? "patches" : operatorTab;
  const active = apps.filter((app) => !app.inactive);
  const inactive = apps.filter((app) => app.inactive);
  const [showInactive, setShowInactive] = useState(false);
  // The open app is always visible, even when it is one of the inactive ones.
  const inactiveOpen = showInactive || inactive.some((app) => app.id === selectedAppId);
  const [menuOpen, setMenuOpen] = useState(false);
  function selectTab(tab: OperatorTab) {
    setMenuOpen(false);
    onSelectTab(tab);
  }
  const itemProps = (app: AppSummary) => ({
    app,
    selected: app.id === selectedAppId,
    health: appHealth[app.id] ?? "loading",
    activeAppTab,
    onSelectApp: (id: string) => {
      setMenuOpen(false);
      onSelectApp(id);
    },
    onSelectTab: selectTab,
  });
  const navigation = (
    <nav className="workspace-links" aria-label="Console">
      <div className="workspace-items">
        <NavButton
          item={{ key: "overview", label: "All apps", icon: LayoutGrid }}
          active={homeActive}
          onClick={() => {
            setMenuOpen(false);
            onGoHome();
          }}
        />

        {apps.length ? (
          <>
            <SectionLabel>Apps</SectionLabel>
            <ul className="grid min-w-0 gap-px">
              {active.map((app) => (
                <AppNavItem key={app.id} {...itemProps(app)} />
              ))}
            </ul>
            {inactive.length ? (
              <div className="mt-1">
                <button
                  type="button"
                  aria-expanded={inactiveOpen}
                  onClick={() => setShowInactive((open) => !open)}
                  className="focus-ring flex w-full items-center gap-1.5 rounded-md px-2.5 py-1.5 text-left text-xs text-muted-foreground hover:text-foreground"
                >
                  <ChevronRight className={`size-3.5 transition ${inactiveOpen ? "rotate-90" : ""}`} aria-hidden="true" />
                  {inactive.length} inactive {inactive.length === 1 ? "app" : "apps"}
                </button>
                {inactiveOpen ? (
                  <ul className="grid min-w-0 gap-px">
                    {inactive.map((app) => (
                      <AppNavItem key={app.id} {...itemProps(app)} />
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </>
        ) : null}

        <SectionLabel>Workspace</SectionLabel>
        <div className="grid gap-px">
          {WORKSPACE_NAV.map((item) => (
            <NavButton key={item.key} item={item} active={operatorTab === item.key} onClick={() => selectTab(item.key)} />
          ))}
        </div>

        <a href={siteLinks.docs} className="focus-ring flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-secondary-foreground hover:bg-muted">
          <BookOpen className="size-4" /> Documentation <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
        </a>
      </div>

      <div className="workspace-account">
        <div className="flex items-center gap-2.5 rounded-md border border-border bg-card p-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[0.7rem] font-semibold text-brand">
            {(operatorEmail || "?").slice(0, 1).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate text-xs text-secondary-foreground">{signedIn ? operatorEmail : "Not signed in"}</span>
          {signedIn ? (
            <button
              type="button"
              onClick={onSignOut}
              className="focus-ring grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="size-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={!configReady}
              className="focus-ring grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40"
              aria-label="Sign in"
              title="Sign in"
            >
              <LogIn className="size-4" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
  return (
    <aside className="operator-sidebar flex min-w-0 flex-col border-b border-border px-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r lg:pb-4">
      <div className="workspace-brand">
        <button
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          className="focus-ring -ml-2 rounded-md p-2 hover:bg-muted lg:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={20} />
        </button>
        <Brand area="Console" />
        <ThemeToggle />
      </div>
      <div className="hidden min-h-0 flex-1 flex-col lg:flex">{navigation}</div>
      {menuOpen && (
        <Overlay drawer title="Console" onDismiss={() => setMenuOpen(false)}>
          {navigation}
        </Overlay>
      )}
    </aside>
  );
}

// ---------------------------------------------------------------------------------------------------
// Top bar

export type Crumb = { label: string; onClick?: () => void; mono?: boolean };

export function ConsoleTopBar({
  crumbs,
  apiState,
  statusText,
  statusStale,
  canRefresh,
  refreshing,
  onRefresh,
}: {
  crumbs: Crumb[];
  apiState: ApiState<JsonRecord>["status"];
  statusText: string;
  statusStale: boolean;
  canRefresh: boolean;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  const live = apiState === "ready";
  return (
    <header className="operator-topbar sticky top-0 z-20 flex min-w-0 items-center gap-3 border-b border-border px-4 py-2.5 sm:px-6">
      <nav aria-label="Breadcrumb" className="flex min-w-0 flex-1 items-center gap-1.5 text-sm">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <span key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 ? <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" /> : null}
              {crumb.onClick && !last ? (
                <button type="button" onClick={crumb.onClick} className="focus-ring truncate rounded text-muted-foreground hover:text-foreground">
                  {crumb.label}
                </button>
              ) : (
                <span className={`truncate ${last ? "font-medium text-foreground" : "text-muted-foreground"} ${crumb.mono ? "font-mono text-xs" : ""}`}>
                  {crumb.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>
      {statusText ? (
        <span role="status" aria-live="polite" className={`hidden text-xs md:inline ${statusStale ? "text-foreground" : "text-muted-foreground"}`}>
          {statusText}
        </span>
      ) : null}
      <span
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-secondary-foreground"
        title={live ? "The control plane answered its health check" : "Control plane health not confirmed"}
      >
        <span className={`size-1.5 rounded-full ${live ? "bg-[var(--status-dot)]" : apiState === "error" ? "bg-[#c0392b]" : "bg-[#b8b8be]"}`} />
        {live ? "Live" : apiState === "error" ? "Unreachable" : "Checking"}
      </span>
      <Button
        type="button"
        variant="outline"
        className="h-8 shrink-0 border-border bg-card px-2.5 text-foreground hover:bg-secondary"
        disabled={!canRefresh || refreshing}
        onClick={onRefresh}
        aria-label="Refresh"
      >
        <RefreshCcw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
        <span className="hidden sm:inline">Refresh</span>
      </Button>
    </header>
  );
}

// ---------------------------------------------------------------------------------------------------
// Apps home

/** The newest build any phone has checked in on, and how many phones run it. */
function latestBuild(app: AppSummary): { version: string; devices: number } | null {
  const groups = app.view?.installs ?? [];
  const newest = [...groups].filter((g) => g.devices > 0).sort((a, b) => compareVersionsDesc(a.version, b.version))[0];
  return newest ? { version: newest.version || "Unregistered build", devices: newest.devices } : null;
}

export function AppsHome({
  apps,
  loading,
  search,
  onSearch,
  onSelectApp,
  isAdmin,
}: {
  apps: AppSummary[];
  loading: boolean;
  search: string;
  onSearch: (value: string) => void;
  onSelectApp: (appId: string) => void;
  isAdmin: boolean;
}) {
  const query = search.trim().toLowerCase();
  const digests = useMemo(() => new Map(apps.map((app) => [app.id, digestApp(app)])), [apps]);
  const [showInactive, setShowInactive] = useState(false);
  const matches = (app: AppSummary) => !query || `${app.id} ${app.name}`.toLowerCase().includes(query);
  // While searching, every match is a card; otherwise inactive apps sit in a collapsed list below.
  const inactive = query ? [] : apps.filter((app) => app.inactive);
  const shown = apps
    .filter((app) => matches(app) && (query || !app.inactive))
    // Something broken first; otherwise keep the server's order.
    .sort((a, b) => Number(digests.get(b.id)?.health === "failing") - Number(digests.get(a.id)?.health === "failing"));
  const failingApps = apps.filter((app) => digests.get(app.id)?.health === "failing").length;

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Apps</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {loading && !apps.length
              ? "Loading your apps…"
              : !apps.length ? "Connect your first Flutter project."
              : failingApps
                ? `${failingApps} ${failingApps === 1 ? "app has" : "apps have"} a failing patch. Check device health for details.`
                : `${apps.length} ${apps.length === 1 ? "app" : "apps"}${isAdmin ? " in this control plane" : ""}. Choose an app to see releases, patches and device health.`}
          </p>
        </div>
        {apps.length > 6 || search ? (
          <label className="flex h-9 w-full items-center gap-2 rounded-md border border-border bg-card px-3 sm:w-64 focus-within:border-brand">
            <Search className="size-4 text-muted-foreground" />
            <span className="sr-only">Search apps</span>
            <input
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Search apps"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
        ) : null}
      </div>

      {loading && !apps.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="h-[196px] animate-pulse rounded-lg border border-border bg-card" />
          ))}
        </div>
      ) : !apps.length ? (
        <section className="workspace-start">
          <h2>Set up your app</h2>
          <p>Once you’ve installed the Soroq CLI, run these commands from your Flutter project folder.</p>
          <CommandBlock code={"soroq init\nsoroq doctor"} />
          <p>Follow the guide to sign in and register your first release.</p>
          <a className="ink-button focus-ring" href={siteLinks.guide("getting-started")}>
            Open setup guide <ArrowRight size={17} />
          </a>
        </section>
      ) : query && !shown.length ? (
        <div className="flex flex-wrap items-center gap-3 border-y border-border py-6 text-sm">
          <span role="status" className="text-muted-foreground">No apps match this search.</span>
          <button className="focus-ring font-medium text-brand" type="button" onClick={() => onSearch("")}>Clear search</button>
        </div>
      ) : shown.length ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
          {shown.map((app) => {
            const d = digests.get(app.id)!;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app.id)}
                className={`focus-ring group grid min-w-0 content-between gap-5 rounded-lg border bg-card p-5 text-left transition-colors hover:border-input hover:bg-muted/50 ${
                  d.health === "failing" ? "border-[#c0392b]/50" : "border-border"
                }`}
              >
                <div className="flex min-w-0 items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-base font-semibold">{app.name}</span>
                      <PlatformTags platforms={app.platforms} />
                    </div>
                    {app.name !== app.id ? <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">{app.id}</p> : null}
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-foreground" />
                </div>
                {d.patches ? <DeliveryPulse rows={d.pulse} size="sm" /> : null}
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <p className={`flex min-w-0 items-center gap-2 text-sm font-medium ${APP_HEALTH_TEXT[d.health]}`}>
                    <HealthDot health={d.health} />
                    <span>{d.verdict}</span>
                  </p>
                  {latestBuild(app) ? (
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">{latestBuild(app)!.version}</span> on{" "}
                      <span className="font-semibold text-foreground">{latestBuild(app)!.devices.toLocaleString("en-US")}</span> phones
                    </p>
                  ) : null}
                  {d.patches && d.health !== "loading" && d.health !== "unknown" ? (
                    <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span>
                        <span className="font-semibold text-foreground">{pct(d.successRate)}</span> booted cleanly
                      </span>
                      <span>
                        <span className="font-semibold text-foreground">{d.patches}</span> {d.patches === 1 ? "patch" : "patches"}
                      </span>
                    </p>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      ) : null}

      {inactive.length ? (
        <section>
          <button
            type="button"
            aria-expanded={showInactive}
            onClick={() => setShowInactive((open) => !open)}
            className="focus-ring flex items-center gap-1.5 rounded text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className={`size-4 transition ${showInactive ? "rotate-90" : ""}`} aria-hidden="true" />
            {inactive.length} inactive {inactive.length === 1 ? "app" : "apps"}
            <span className="text-muted-foreground">· no phones this week and no patches</span>
          </button>
          {showInactive ? (
            <ul className="mt-2 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
              {inactive.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.id)}
                    className="focus-ring flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-muted"
                  >
                    <span className="min-w-0 flex-1 truncate">{app.name}</span>
                    {app.name !== app.id ? <span className="hidden truncate font-mono text-xs text-muted-foreground sm:block">{app.id}</span> : null}
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------
// App header (every app screen) and overview

export function AppHeader({
  app,
  digest,
  section,
  actions,
}: {
  app: AppSummary;
  digest: AppDigest;
  section?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight">{section ?? app.name}</h1>
          {section ? null : <PlatformTags platforms={app.platforms} />}
        </div>
        <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {section ? <span className="font-medium text-foreground">{app.name}</span> : null}
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <span className="truncate font-mono text-xs">{app.id}</span>
            <CopyButton value={app.id} label="Copy app id" />
          </span>
          {app.owner ? <span className="truncate">Owner {app.owner}</span> : null}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {section ? (
          <span className={`mr-2 inline-flex items-center gap-2 text-sm ${APP_HEALTH_TEXT[digest.health]}`}>
            <HealthDot health={digest.health} />
            {digest.verdict}
          </span>
        ) : null}
        {actions}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------
// One patch

export function PatchHealthPanel({
  patchId,
  delivery,
  identity,
  loading,
  error,
  raw,
  onRollback,
  onOpenDeviceHealth,
}: {
  patchId: string;
  delivery: PatchDeliveryRow | null;
  identity: Array<{ label: string; value: string }>;
  loading: boolean;
  error: string;
  raw: JsonRecord | null;
  onRollback: () => void;
  onOpenDeviceHealth: () => void;
}) {
  if (!patchId) {
    return (
      <div className="rounded-lg border border-border bg-card p-5">
        <p className="text-sm font-semibold">Choose a patch</p>
        <p className="mt-1 text-sm text-muted-foreground">Open one from the Patches list to see what devices reported about it.</p>
      </div>
    );
  }
  const h: Health | null = delivery ? healthOf(delivery) : null;
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
      {error ? (
        <p className="rounded-md border border-[#c0392b]/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      ) : null}
      <section className="rounded-lg border border-border bg-card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Patch #{delivery?.patchNumber ?? identity.find((r) => r.label === "Patch number")?.value}</p>
            <p className={`mt-1 flex items-center gap-2 text-lg font-semibold ${h ? HEALTH[h].text : "text-muted-foreground"}`}>
              {loading ? (
                "Loading device reports…"
              ) : h ? (
                <>
                  <span className={`size-2.5 rounded-full ${HEALTH[h].dot}`} />
                  {HEALTH[h].label}
                </>
              ) : (
                "No device reports for this patch"
              )}
            </p>
            <p className="mt-1 break-all font-mono text-xs text-muted-foreground">{patchId}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button type="button" variant="outline" className="h-9 border-input bg-card text-foreground hover:bg-secondary" onClick={onOpenDeviceHealth}>
              <Activity className="size-4" />
              Device health
            </Button>
            {delivery && !delivery.rolledBack ? (
              <Button type="button" className="h-9 bg-[#c0392b] text-white hover:bg-[#a53125]" onClick={onRollback}>
                <RotateCcw className="size-4" />
                Roll back
              </Button>
            ) : null}
          </div>
        </div>
        {delivery ? (
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-muted-foreground">Booted cleanly</dt>
              <dd className="mt-0.5 text-xl font-semibold tabular-nums">{pct(rate(delivery.successfulDevices, delivery.failedDevices))}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Devices booted</dt>
              <dd className="mt-0.5 text-xl font-semibold tabular-nums">{delivery.successfulDevices}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Devices failed</dt>
              <dd className={`mt-0.5 text-xl font-semibold tabular-nums ${delivery.failedDevices ? "text-destructive" : ""}`}>{delivery.failedDevices}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">State</dt>
              <dd className="mt-0.5 text-xl font-semibold">{delivery.rolledBack ? "Rolled back" : "Live"}</dd>
            </div>
          </dl>
        ) : null}
        {delivery?.failureClasses.length ? (
          <div className="mt-5 border-t border-border pt-4">
            <p className="text-sm font-semibold">Why devices failed</p>
            <ul className="mt-2 grid gap-2">
              {delivery.failureClasses.map((c) => (
                <li key={c.label} className="text-sm">
                  <span className="font-medium">{c.title}</span>
                  <span className="text-muted-foreground"> · {c.count} {c.count === 1 ? "device" : "devices"}</span>
                  <p className="text-muted-foreground">{REASON_EXPLAINED[c.label] ?? ""}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section>
        <h2 className="text-base font-semibold">Identity</h2>
        <dl className="mt-3 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {identity.map((row) => (
            <div key={row.label} className="min-w-0 bg-card px-4 py-3">
              <dt className="text-xs text-muted-foreground">{row.label}</dt>
              <dd className="mt-0.5 truncate font-mono text-xs text-foreground" title={row.value}>{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {raw ? (
        <details className="rounded-lg border border-border bg-card">
          <summary className="cursor-pointer px-4 py-2.5 text-sm text-secondary-foreground">Server response</summary>
          <pre className="max-h-80 overflow-auto border-t border-border p-4 text-xs leading-5 text-secondary-foreground">{JSON.stringify(raw, null, 2)}</pre>
        </details>
      ) : null}
    </div>
  );
}
