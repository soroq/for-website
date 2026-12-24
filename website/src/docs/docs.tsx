import { ArrowRight } from "lucide-react";
import { CommandBlock } from "@/shared/primitives";
import { PRODUCT } from "@/lib/productConstants";
import { DocsShell } from "@/docs/DocsLayout";
import { installCommand, navModel } from "@/docs/registry";

// Docs home: served at the docs host root ("/") through App -> DocsHome. It
// shares the DocsShell chrome (nav, search) with the content pages and lists
// every page from the registry, so a new page shows up here by itself.
const STARTS = [
  { href: "/getting-started", title: "Getting started", body: "From a normal Flutter app to a published patch, on both platforms." },
  { href: "/android-quickstart", title: "Android guide", body: "App bundle, patch, rollout and rollback." },
  { href: "/ios-quickstart", title: "iOS guide", body: "Signed IPA, patch, rollout and rollback." },
];

const linkCard = "focus-ring group rounded-xl border border-primary/10 bg-card p-5 transition-colors hover:border-primary/25";

export function DocsHome() {
  return (
    <DocsShell activeSlug="">
      <div className="mx-auto w-full max-w-[46rem]">
        <h1 className="text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
          Soroq documentation
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          Soroq sends Dart code fixes to a Flutter app that is already installed, on Android and iOS. These pages
          are for CLI {PRODUCT.cliVersion} and Flutter {PRODUCT.flutterVersion}.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {STARTS.map((s) => (
            <a key={s.href} href={s.href} className={linkCard}>
              <span className="flex items-center justify-between gap-2 font-semibold text-foreground">
                {s.title}
                <ArrowRight className="size-4 shrink-0 text-coral transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">{s.body}</span>
            </a>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-bold tracking-[-0.02em] text-foreground">Install the CLI</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          For macOS and Linux. You need an account to publish, not to install.
        </p>
        <div className="mt-4">
          <CommandBlock code={installCommand} />
        </div>

        <h2 className="mt-12 text-xl font-bold tracking-[-0.02em] text-foreground">All pages</h2>
        <div className="mt-4 space-y-8">
          {navModel().map((g) => (
            <section key={g.group}>
              <h3 className="text-sm font-medium text-muted-foreground">{g.group}</h3>
              <ul className="mt-2 divide-y divide-primary/10 border-y border-primary/10">
                {g.pages.map((p) => (
                  <li key={p.slug}>
                    <a href={`/${p.slug}`} className="focus-ring group grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
                      <span className="font-medium text-foreground group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                      <span className="text-sm leading-6 text-muted-foreground">{p.summary}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </DocsShell>
  );
}
