// Shared reading layout, navigation and keyboard search for all guides.
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CornerDownLeft,
  ArrowUpRight,
  FlaskConical,
  Info,
  Layers,
  Menu,
  RotateCcw,
  Search,
  Smartphone,
  X,
} from "lucide-react";

import { Brand } from "@/shared/Brand";
import { Overlay } from "@/shared/Overlay";
import { ThemeToggle } from "@/shared/ThemeToggle";
import { siteLinks } from "@/shared/siteLinks";
import "./docs.css";
import { PRODUCT } from "@/lib/productConstants";
import { CommandBlock } from "@/shared/primitives";
import { anchorFor, navModel, prevNext } from "@/docs/registry";
import { searchIndex, useSearchIndex, type SearchHit } from "@/docs/search";
import type { CalloutTone, DocCallout, DocEnvVar, DocPage, DocSection, Platform } from "@/docs/types";

const READING = "mx-auto w-full max-w-[46rem]";

/* -------------------------------------------------------------- platform ctx */

type PlatformState = {
  platform: Platform;
  setPlatform: (p: Platform) => void;
  locked: boolean;
};
const PlatformContext = createContext<PlatformState | null>(null);
function usePlatform(): PlatformState {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error("usePlatform used outside DocsShell");
  return ctx;
}

const STORE_KEY = "soroq.docs.platform";
function readStoredPlatform(): Platform {
  try {
    const v = window.localStorage.getItem(STORE_KEY);
    return v === "ios" ? "ios" : "android";
  } catch {
    return "android";
  }
}

/* ------------------------------------------------------------- inline code */

// Text between backticks is shown in the code face.
function Prose({ text }: { text: string }) {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="rounded bg-secondary px-1 py-0.5 font-mono text-[0.88em] text-foreground [overflow-wrap:anywhere]"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );
}

/* ---------------------------------------------------------------- callouts */

const TONE: Record<CalloutTone, { bg: string; icon: string; Icon: typeof Info; label: string }> = {
  note: { bg: "bg-blueprint/[0.08]", icon: "text-blueprint", Icon: Info, label: "Note" },
  warning: { bg: "bg-warning/10", icon: "text-warning-foreground", Icon: AlertCircle, label: "Warning" },
  experimental: { bg: "bg-violet/[0.1]", icon: "text-violet", Icon: FlaskConical, label: "Experimental" },
  device: { bg: "bg-coral/[0.08]", icon: "text-coral", Icon: Smartphone, label: "Device only" },
  verified: { bg: "bg-signal/[0.1]", icon: "text-signal", Icon: CheckCircle2, label: "Verified" },
  staged: { bg: "bg-warning/10", icon: "text-warning-foreground", Icon: Layers, label: "Staged" },
  rollback: { bg: "bg-destructive/[0.08]", icon: "text-destructive", Icon: RotateCcw, label: "Rollback" },
};

function Callout({ callout }: { callout: DocCallout }) {
  const t = TONE[callout.tone];
  const Icon = t.Icon;
  return (
    <div className={`flex gap-3 rounded-xl ${t.bg} px-4 py-3.5`}>
      <Icon className={`mt-0.5 size-4 shrink-0 ${t.icon}`} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{callout.title ?? t.label}</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          <Prose text={callout.body} />
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- env / origin */

const ORIGIN_LABEL: Record<DocEnvVar["origin"], { text: string; cls: string }> = {
  "you-choose": { text: "you choose", cls: "text-blueprint" },
  generated: { text: "generated", cls: "text-violet" },
  "soroq-returns": { text: "Soroq returns", cls: "text-signal" },
  constant: { text: "constant", cls: "text-muted-foreground" },
};

function EnvBlock({ env }: { env: DocEnvVar[] }) {
  const script = env.map((e) => `export ${e.name}=${e.example}`).join("\n");
  return (
    <div className="mt-4 space-y-3">
      <CommandBlock code={script} />
      <div className="overflow-hidden rounded-xl border border-primary/10 bg-card">
        {env.map((e, i) => {
          const o = ORIGIN_LABEL[e.origin];
          return (
            <div
              key={e.name}
              className={`grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4 ${i > 0 ? "border-t border-primary/10" : ""}`}
            >
              <div className="flex flex-col gap-1">
                <code className="font-mono text-[0.72rem] font-semibold text-foreground">{e.name}</code>
                <span className={`text-xs ${o.cls}`}>{o.text}</span>
              </div>
              <span className="text-sm leading-6 text-muted-foreground">
                <Prose text={e.note} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- code tabs */

function CodeTabs({ section }: { section: DocSection }) {
  const { platform, setPlatform, locked } = usePlatform();
  const tabs = section.codeTabs ?? [];
  const active = tabs.find((t) => t.platform === platform) ?? tabs[0];
  if (!active) return null;
  return (
    <div className="mt-4">
      <div className="mb-2 flex gap-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.platform}
            type="button"
            aria-pressed={tab.platform === active.platform}
            disabled={locked && tab.platform !== active.platform}
            onClick={() => !locked && setPlatform(tab.platform)}
            className={`focus-ring rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              tab.platform === active.platform
                ? "bg-foreground text-background"
                : "bg-card text-muted-foreground hover:bg-accent"
            }`}
          >
            {tab.label ?? tab.platform}
          </button>
        ))}
      </div>
      <CommandBlock code={active.code} />
    </div>
  );
}

/* ------------------------------------------------------------ section view */

function OutputLine({ text }: { text: string }) {
  return (
    <div className="mt-3 flex items-start gap-2 rounded-lg border border-primary/10 bg-secondary/50 px-3.5 py-2.5">
      <span className="shrink-0 text-[0.8rem] leading-6 text-muted-foreground">Prints</span>
      <code className="min-w-0 font-mono text-[0.78rem] leading-6 text-foreground [overflow-wrap:anywhere]">
        {text}
      </code>
    </div>
  );
}

// Commands, flags, paths and config keys are shown in the code face.
const CODE_TERM = /^(soroq( |\.lock)|--|\.soroq|[a-z]+_[a-z_.]+$|channel$|flavors$)/;

function SectionView({ section }: { section: DocSection }) {
  const id = section.anchor || anchorFor(section.heading);
  return (
    <section id={id} className="scroll-mt-24 pt-10">
      <h2 className="group relative">
        <a
          href={`#${id}`}
          className="focus-ring absolute -left-5 hidden text-coral opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 sm:inline"
          aria-label={`Link to ${section.heading}`}
        >
          #
        </a>
        {section.heading}
      </h2>

      {section.cwd ? (
        <p className="mt-1.5 text-[0.8rem] text-muted-foreground">
          Run in the directory that holds pubspec.yaml
        </p>
      ) : null}

      {section.intro ? (
        <p className="mt-3 text-[0.95rem] leading-7 text-muted-foreground">
          <Prose text={section.intro} />
        </p>
      ) : null}

      {section.env && section.env.length > 0 ? <EnvBlock env={section.env} /> : null}

      {section.commands && section.commands.length > 0 ? (
        <div className="mt-4 space-y-3">
          {section.commands.map((code) => (
            <CommandBlock key={code} code={code} />
          ))}
        </div>
      ) : null}

      {section.codeTabs && section.codeTabs.length > 0 ? <CodeTabs section={section} /> : null}

      {section.output ? <OutputLine text={section.output} /> : null}

      {section.rows && section.rows.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-xl border border-primary/10 bg-card">
          {section.rows.map((row, i) => (
            <div
              key={row.term}
              className={`grid gap-1 px-4 py-3.5 sm:grid-cols-[0.4fr_1fr] sm:gap-4 ${i > 0 ? "border-t border-primary/10" : ""}`}
            >
              <span
                className={`min-w-0 text-foreground [overflow-wrap:anywhere] ${CODE_TERM.test(row.term) ? "font-mono text-[0.8rem] font-medium leading-6" : "text-sm font-semibold leading-6"}`}
              >
                {row.term}
              </span>
              <span className="min-w-0 text-sm leading-6 text-muted-foreground [overflow-wrap:anywhere]">
                <Prose text={row.detail} />
              </span>
            </div>
          ))}
        </div>
      ) : null}

      {section.next ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowRight className="size-3.5 text-coral" />
          <span>
            <span className="font-semibold text-foreground">Next:</span> {section.next}
          </span>
        </p>
      ) : null}

      {section.callouts && section.callouts.length > 0 ? (
        <div className="mt-4 space-y-3">
          {section.callouts.map((c) => (
            <Callout key={c.body} callout={c} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

/* --------------------------------------------------------------- left nav */

function LeftNav({ activeSlug, onNavigate }: { activeSlug?: string; onNavigate?: () => void }) {
  const groups = navModel();
  return (
    <nav aria-label="Docs" className="space-y-6 text-sm">
      <a
        href={siteLinks.docs}
        onClick={onNavigate}
        aria-current={activeSlug === "" ? "page" : undefined}
        className={`focus-ring flex items-center gap-2 rounded-md px-3 py-1.5 font-semibold transition-colors ${
          activeSlug === ""
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <BookOpen className="size-4 text-coral" />
        Overview
      </a>
      {groups.map((g) => (
        <div key={g.group}>
          <p className="px-3 text-xs font-medium text-muted-foreground">{g.group}</p>
          <ul className="mt-2 space-y-0.5">
            {g.pages.map((p) => {
              const active = p.slug === activeSlug;
              return (
                <li key={p.slug}>
                  <a
                    href={`/${p.slug}`}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`focus-ring flex items-center gap-2 rounded-md px-3 py-1.5 transition-colors ${
                      active
                        ? "bg-accent font-semibold text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    }`}
                  >
                    {p.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/* -------------------------------------------------------------- search UI */

function SearchPalette({ onClose }: { onClose: () => void }) {
  const { index, failed } = useSearchIndex();
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const hits: SearchHit[] = useMemo(() => (index ? searchIndex(index, q) : []), [index, q]);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    list.current?.children[cursor]?.scrollIntoView({ block: "nearest" });
  }, [cursor, q]);
  function go(hit: SearchHit) {
    onClose();
    window.location.href = `/${hit.slug}#${hit.anchor}`;
  }
  return (
    <Overlay title="Search documentation" onDismiss={onClose}>
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="size-4 text-muted-foreground" />
        <input
          data-initial-focus
          aria-label="Search the docs"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="results"
          aria-activedescendant={hits[cursor] ? "result-" + cursor : undefined}
          autoComplete="off"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setCursor(0);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || !hits.length) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setCursor((c) => (c + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length);
            } else if (e.key === "Enter" && hits[cursor]) go(hits[cursor]);
          }}
          placeholder="Search the docs..."
          className="w-full min-w-0 bg-transparent py-4 text-base outline-none placeholder:text-muted-foreground"
        />
        <button
          className="focus-ring rounded-md p-2 text-muted-foreground hover:bg-muted"
          type="button"
          onClick={onClose}
          aria-label="Close search"
        >
          <X size={18} />
        </button>
      </div>
      <ul
        ref={list}
        id="results"
        role="listbox"
        aria-label="Search results"
        className="max-h-[52vh] overflow-y-auto p-2 empty:hidden"
      >
        {hits.map((hit, i) => (
          <li
            key={hit.slug + "#" + hit.anchor}
            id={"result-" + i}
            role="option"
            aria-selected={cursor === i}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") setCursor(i);
            }}
            onClick={() => go(hit)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left aria-selected:bg-accent"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{hit.heading}</span>
              <span className="block text-xs text-muted-foreground">{hit.title}</span>
            </span>
            {i === cursor && <CornerDownLeft className="size-4 text-brand" />}
          </li>
        ))}
      </ul>
      {!hits.length && (
        <p role="status" className="px-5 py-4 text-sm text-muted-foreground">
          {failed
            ? "Search is unavailable. Reopen search to try again."
            : !index
              ? "Loading guides…"
              : q.trim()
                ? "No results. Try a command or a platform name."
                : "Search for a command, platform, or topic."}
        </p>
      )}
    </Overlay>
  );
}

function SearchButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+k Control+k"
      className="focus-ring inline-flex items-center gap-2 rounded-lg border border-primary/12 bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60"
    >
      <Search className="size-3.5" />
      <span className="sr-only sm:not-sr-only">
        Search<span className="sr-only"> the docs</span>
      </span>
      <kbd
        aria-hidden="true"
        className="hidden rounded border border-primary/15 px-1.5 font-mono text-[0.6rem] sm:inline"
      >
        ⌘K
      </kbd>
    </button>
  );
}

/* ------------------------------------------------------------------ shell */

export function DocsShell({
  activeSlug,
  lockPlatform,
  toc,
  children,
}: {
  activeSlug?: string;
  lockPlatform?: Platform;
  toc?: { heading: string; anchor: string }[];
  children: ReactNode;
}) {
  const [platform, setPlatformState] = useState<Platform>(() => lockPlatform ?? readStoredPlatform());
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string | undefined>(toc?.[0]?.anchor);

  useEffect(() => {
    if (lockPlatform) setPlatformState(lockPlatform);
  }, [lockPlatform]);

  const setPlatform = (p: Platform) => {
    if (lockPlatform) return;
    setPlatformState(p);
    try {
      window.localStorage.setItem(STORE_KEY, p);
    } catch {
      /* ignore */
    }
  };

  // Cmd+K to open search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setDrawer(false);
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll-spy for the right "On this page".
  useEffect(() => {
    if (!toc || toc.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveAnchor(visible[0].target.id);
      },
      { rootMargin: "-84px 0px -70% 0px" },
    );
    for (const item of toc) {
      const el = document.getElementById(item.anchor);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [toc]);

  return (
    <PlatformContext.Provider value={{ platform, setPlatform, locked: !!lockPlatform }}>
      <div className="manual min-h-screen bg-background text-foreground">
        <a className="skip-doc" href="#article">
          Skip to content
        </a>
        <header className="docs-header">
          <div className="manual-width">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="focus-ring -ml-2 rounded-md p-2 lg:hidden"
              aria-haspopup="dialog"
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <Brand area="Docs" />
            <a
              href="/product-status"
              className="focus-ring hidden rounded text-sm text-muted-foreground md:inline"
            >
              {PRODUCT.cliVersion}
            </a>
            <div className="docs-tools">
              <SearchButton onOpen={() => setSearch(true)} />
              <ThemeToggle />
              <a href={siteLinks.console} className="site-link focus-ring">
                Console <ArrowUpRight />
              </a>
            </div>
          </div>
        </header>

        <div className="manual-width flex gap-8">
          {/* left nav (desktop) */}
          <aside aria-label="Documentation navigation" className="guide-rail hidden w-56 lg:block">
            <LeftNav activeSlug={activeSlug} />
          </aside>

          {/* content + right toc */}
          <div className="flex min-w-0 flex-1 gap-8">
            <main id="article" tabIndex={-1} className="min-w-0 flex-1 pb-14 pt-8 lg:pt-10">
              {children}
            </main>
            {toc && toc.length > 0 ? (
              <aside aria-label="On this page" className="guide-rail hidden w-52 xl:block">
                <p className="text-xs font-medium text-muted-foreground">On this page</p>
                <ul className="mt-3 space-y-1 border-l border-primary/10 text-sm">
                  {toc.map((item) => (
                    <li key={item.anchor}>
                      <a
                        href={`#${item.anchor}`}
                        aria-current={activeAnchor === item.anchor ? "location" : undefined}
                        className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                          activeAnchor === item.anchor
                            ? "border-l-coral font-semibold text-foreground"
                            : "border-l-transparent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        </div>

        {drawer && (
          <Overlay drawer title="Documentation" onDismiss={() => setDrawer(false)}>
            <LeftNav activeSlug={activeSlug} onNavigate={() => setDrawer(false)} />
            <a href={siteLinks.console} className="site-link focus-ring mt-5 px-3">
              Console <ArrowUpRight />
            </a>
          </Overlay>
        )}
        {search && <SearchPalette onClose={() => setSearch(false)} />}
      </div>
    </PlatformContext.Provider>
  );
}

/* ---------------------------------------------------------- page renderer */

function Breadcrumb({ page }: { page: DocPage }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <a href={siteLinks.docs} className="focus-ring rounded hover:text-foreground">
        Docs
      </a>
      <ChevronRight className="size-3" />
      <span>{page.group}</span>
      <ChevronRight className="size-3" />
      <span className="text-foreground">{page.title}</span>
    </nav>
  );
}

function PrevNext({ slug }: { slug: string }) {
  const { prev, next } = prevNext(slug);
  if (!prev && !next) return null;
  return (
    <div className="mt-14 grid gap-3 border-t border-primary/10 pt-8 sm:grid-cols-2">
      {prev ? (
        <a
          href={`/${prev.slug}`}
          className="focus-ring group flex flex-col rounded-xl border border-primary/10 bg-card px-4 py-3 transition-colors hover:bg-secondary/50"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowLeft className="size-3" /> Previous
          </span>
          <span className="mt-1 font-semibold text-foreground">{prev.title}</span>
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a
          href={`/${next.slug}`}
          className="focus-ring group flex flex-col rounded-xl border border-primary/10 bg-card px-4 py-3 text-right transition-colors hover:bg-secondary/50"
        >
          <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            Next <ArrowRight className="size-3" />
          </span>
          <span className="mt-1 font-semibold text-foreground">{next.title}</span>
        </a>
      ) : (
        <span />
      )}
    </div>
  );
}

export function DocsLayout({ page }: { page: DocPage }) {
  useEffect(() => {
    // Browsers can resolve the fragment before the React article has mounted.
    if (window.location.hash && !window.scrollY) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
    document.title = `${page.title} | Soroq docs`;
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = `https://docs.soroq.dev/${page.slug}`;
  }, [page.slug, page.title]);

  const toc = page.sections
    .filter((s) => !s.platform)
    .map((s) => ({ heading: s.heading, anchor: s.anchor || anchorFor(s.heading) }));

  return (
    <DocsShell activeSlug={page.slug} lockPlatform={page.platform} toc={toc}>
      <article className={READING}>
        <Breadcrumb page={page} />
        <h1 className="mt-4">{page.title}</h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">{page.summary}</p>

        {page.sections.map((section) => (
          <SectionView key={section.anchor || section.heading} section={section} />
        ))}

        {page.related && page.related.length > 0 ? (
          <div className="mt-12 border-t border-primary/10 pt-6">
            <p className="text-xs font-medium text-muted-foreground">Related</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {page.related.map((r) => (
                <a key={r.slug} href={`/${r.slug}`} className="site-link focus-ring mr-4 py-1">
                  <ArrowRight className="size-3 text-coral" />
                  {r.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <PrevNext slug={page.slug} />
      </article>
    </DocsShell>
  );
}
