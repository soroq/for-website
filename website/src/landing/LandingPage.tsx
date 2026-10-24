import { SoroqMark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import "./landing.css";
import { CopyCommand } from "./copy-command";
import { HeroPhone } from "./hero-phone";
import { HowItWorks } from "./how-it-works";
import { BenchChart } from "./bench-chart";
import { DevSequence } from "./dev-sequence";
import { AndroidLogo, AppleLogo } from "./platform-logos";
import { SafetyShelf } from "./safety-shelf";

// PLACEHOLDER: benchmark numbers pending team sign-off. iPhone 15 Pro, ms, lower is better.
const BENCH = [
  { name: "Collections", them: 2264, us: 397.6 },
  { name: "Strings", them: 289, us: 62.4 },
  { name: "Virtual calls", them: 63, us: 57.4 },
  { name: "JSON", them: 48, us: 35.8 },
];

// PLACEHOLDER: prices and limits pending decision.
const PLANS = [
  { name: "Free", price: "$0", note: "For side projects", items: ["1 app", "5,000 patch installs / mo", "Community support"] },
  { name: "Pro", price: "$29", note: "For shipping teams", items: ["3 apps", "50,000 patch installs / mo", "Staged rollouts", "Email support"], featured: true },
  { name: "Scale", price: "$199", note: "For apps at scale", items: ["Unlimited apps", "500,000 patch installs / mo", "90-day analytics retention"] },
  { name: "Enterprise", price: "Custom", note: "For regulated teams", items: ["SSO", "SLA", "Dedicated support"] },
];

const FAQ = [
  { q: "What can I patch?", a: "Dart code, assets and config. Native code and plugin changes still ship through the store." },
  { q: "What happens if a patch crashes my app?", a: "If a patched launch crashes before first frame, the device rolls back to the last good version automatically and won’t download that patch again. You can also roll back server-side at any time." },
  { q: "Does it work on iOS?", a: "Yes. Patched Dart code runs through the Soroq engine on device, including obfuscated apps." },
  { q: "Which Flutter versions are supported?", a: "Exact versions, not ranges. Run soroq flutter use <version> to pin one; soroq doctor tells you if your setup is supported." },
  { q: "What isn’t supported yet?", a: "Add-to-app and multi-engine or multi-scene iOS hosts. Soroq refuses these before building rather than shipping something unsafe." },
];

export default function LandingPage() {
  return (
    <>
      <header data-comment="Nav" className="sticky top-2 z-20 px-4">
        <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between rounded-[14px] bg-white/85 px-1.5 pl-4 text-sm shadow-raised backdrop-blur">
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-2 text-base font-bold tracking-tight">
              <SoroqMark className="size-6" />
              soroq
            </a>
            <div className="hidden items-center gap-5 font-medium text-zinc-600 sm:flex">
              <a href="#how" className={link}>How it works</a>
              <a href="#safety" className={link}>Safety</a>
              <a href="#pricing" className={link}>Pricing</a>
              <a href={PRODUCT.docsUrl} className={link}>Docs</a>
            </div>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <a href={PRODUCT.consoleUrl} className={link}>Sign in</a>
            <a href={PRODUCT.consoleUrl} className={btnDark}>Get started</a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section data-comment="Hero" className="relative -mt-14 overflow-hidden bg-zinc-50 pt-36 pb-20">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-6 text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-display text-balance md:text-7xl">
              Fix your Flutter app today, not after review
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-500 text-pretty">
              Soroq ships signed code patches straight to your users’ devices on Android and iOS,
              with staged rollout, patch health and one-command rollback.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={PRODUCT.consoleUrl} className={btnDark}>Get started</a>
              <CopyCommand command="flutter pub add soroq_flutter" />
            </div>

            <div className="relative mt-16 flex justify-center">
              <HeroPhone />
            </div>
          </div>
        </section>

        {/* How it works */}
        <Section id="how" eyebrow="How it works" title="From bug report to fixed in five commands">
          <HowItWorks />
        </Section>

        {/* Safety: dark band */}
        <section id="safety" data-comment="Safety" className="band scroll-mt-20 bg-[#131316] py-32 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mx-auto mb-14 max-w-2xl text-center text-3xl font-display text-balance md:text-4xl">Built to fail closed</h2>
            <SafetyShelf />
          </div>
        </section>

        {/* Benchmarks */}
        <Section eyebrow="Benchmarks" title="Patched code that stays fast" body="Measured on an iPhone 15 Pro running patched code. Lower is better.">
          <div className={card}>
            <div className="mb-6 flex flex-wrap gap-6 text-xs text-zinc-500">
              <Legend className="bg-accent" label="Soroq" />
              <Legend className="bg-zinc-300" label="Other OTA" />
              <span className="w-full font-mono uppercase sm:ml-auto sm:w-auto tracking-[0.12em] text-zinc-400">ms · placeholder data</span>
            </div>
            <BenchChart rows={BENCH} />
          </div>
        </Section>

        {/* Platforms */}
        <Section eyebrow="Platforms" title="One plugin. Both stores.">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { name: "Android", Logo: AndroidLogo, body: "Dart code, asset and config patches. Multi-ABI, flavors and obfuscated builds covered. Tampered patches are refused on device." },
              { name: "iOS", Logo: AppleLogo, body: "Real Dart code patching through the Soroq engine, obfuscated apps included. Boot, crash and refusal reports land in the same analytics as Android." },
            ].map(({ name, Logo, body }) => (
              <div key={name} className={`${card} group`}>
                <div className="grid size-14 place-items-center rounded-2xl bg-zinc-50 shadow-[0_0_0_1px_rgb(0_0_0/0.05)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:-rotate-6 group-hover:bg-zinc-100">
                  <Logo className="size-7 text-zinc-900" />
                </div>
                <h3 className="mt-6 font-medium">{name}</h3>
                <p className="mt-2 text-zinc-600">{body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Developer experience */}
        <Section id="docs" eyebrow="Developer experience" title="Know it’s supported before you build">
          <DevSequence />
        </Section>

        {/* Pricing */}
        <Section id="pricing" eyebrow="Pricing" title="Start free. Pay when it matters." body="Placeholder pricing.">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <div key={p.name} className={`${card} flex flex-col ${p.featured ? "shadow-[0_0_0_2px_var(--color-accent),0_4px_10px_-4px_rgb(0_0_0/0.1)]" : ""}`}>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-500">{p.name}</p>
                <p className="mt-1 text-sm text-zinc-400">{p.note}</p>
                <p className="mt-6 text-4xl font-bold tracking-tight tabular-nums">
                  {p.price}
                  {p.price.startsWith("$") && <span className="text-sm font-normal text-zinc-400"> /mo</span>}
                </p>
                <ul className="mt-6 flex-1 space-y-2 text-sm text-zinc-600">
                  {p.items.map((i) => <li key={i} className="flex gap-2"><span className="text-zinc-400">✔</span>{i}</li>)}
                </ul>
                <a href={PRODUCT.consoleUrl} className={`mt-8 text-center ${p.featured ? btnDark : btnLight}`}>
                  {p.name === "Enterprise" ? "Talk to us" : "Get started"}
                </a>
              </div>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section eyebrow="FAQ" title="Before you ship your first patch">
          <div className="divide-hairline-y divide-zinc-200 hairline-y border-zinc-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium transition-colors duration-150 hover:text-zinc-600">
                  {f.q}
                  <span className="text-zinc-400 transition-transform duration-200 ease-out group-open:rotate-45">+</span>
                </summary>
                <p className="faq-body mt-3 max-w-2xl text-sm text-zinc-500">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* Final CTA */}
        <section id="start" data-comment="Final CTA" className="relative scroll-mt-20 overflow-hidden bg-zinc-50 py-32 text-center">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative px-6">
            <h2 className="text-4xl font-display text-balance md:text-5xl">Your next bug fix doesn’t have to wait</h2>
            <p className="mt-4 text-zinc-500">Add Soroq to your Flutter app in a minute.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CopyCommand command="flutter pub add soroq_flutter" />
              <a href={`${PRODUCT.docsUrl}getting-started`} className={btnLight}>Read the docs</a>
            </div>
          </div>
        </section>
      </main>

      <footer data-comment="Footer" className="hairline-t border-zinc-200 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-10 text-sm text-zinc-500">
          <span className="flex items-center gap-2 font-bold tracking-tight text-zinc-900">
              <SoroqMark className="size-5" />
              soroq
            </span>
          <div className="flex gap-6">
            <a href={PRODUCT.docsUrl} className={link}>Docs</a>
            <a href="#pricing" className={link}>Pricing</a>
            <a href="https://github.com/soroq" className={link}>GitHub</a>
          </div>
          <span>© 2026 Soroq</span>
        </div>
      </footer>
    </>
  );
}

const link = "-my-2 py-2 transition-colors duration-150 hover:text-zinc-950";
const btnDark =
  "rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-[background-color,scale] duration-150 ease-out hover:bg-zinc-700 active:scale-[0.96]";
const btnLight =
  "rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-control transition-[background-color,scale] duration-150 ease-out hover:bg-zinc-50 active:scale-[0.96]";
const card =
  "rounded-2xl bg-white p-6 shadow-raised";

// `eyebrow` names the section for the review tool only; it isn't rendered.
function Section({ id, eyebrow, title, body, children }: { id?: string; eyebrow: string; title: string; body?: string; children: React.ReactNode }) {
  return (
    <section id={id} data-comment={eyebrow} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <h2 className="max-w-xl text-3xl font-display text-balance md:text-4xl">{title}</h2>
      {body && <p className="mt-4 max-w-xl text-zinc-500">{body}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`size-2 rounded-full ${className}`} />
      {label}
    </span>
  );
}
