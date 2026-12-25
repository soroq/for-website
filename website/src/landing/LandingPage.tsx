import { SoroqMark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import "./landing.css";
import { CopyCommand } from "./copy-command";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Menu,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { HowItWorks } from "./how-it-works";
import { DevSequence } from "./dev-sequence";
import { AndroidLogo, AppleLogo } from "./platform-logos";
import { SafetyShelf } from "./safety-shelf";

const IN_A_PATCH = [
  "Screens, logic and text written in Dart",
  "Many pure Dart packages, added or upgraded",
  "Obfuscated builds, on both platforms",
];

const IN_THE_STORE = [
  "Native code, and plugins that contain it",
  "Images, fonts and new icons",
  "A new Flutter version",
];

const FAQ = [
  {
    q: "When do my users get a patch?",
    a: "The app downloads it while it runs and starts it at the next launch. You choose the percentage of devices that get it, and raise it when the reports look right.",
  },
  {
    q: "What happens if a patch crashes my app?",
    a: "The phone goes back to the last good version by itself: after the first crash of a new patch on Android, and after two failed launches in a row on iOS. You can also roll back everyone with one command.",
  },
  {
    q: "Does it work on iOS?",
    a: "Yes. The full cycle, from patch to rollback, passed on a real iPhone 15 Pro with normal and obfuscated builds. Apple decides about each app, so read App Review Guideline 2.5.2 before you ship.",
  },
  {
    q: "Will my app get slower?",
    a: "Code a patch does not touch stays compiled. On iOS, code a patch changes is interpreted: fine for screens and normal logic, much slower for long calculations. Put heavy calculations in a store release.",
  },
  {
    q: "Which Flutter versions are supported?",
    a: `Flutter ${PRODUCT.flutterVersion} today. Soroq supports exact versions, and soroq flutter versions list shows them.`,
  },
  {
    q: "Which apps can’t use it?",
    a: "Flutter screens inside a native app, and iOS apps with several Flutter engines or windows. Soroq tells you before it builds anything.",
  },
];

const START = `${PRODUCT.docsUrl}getting-started`;

export default function LandingPage() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const links = [
    ["How it works", "#how"],
    ["Safety", "#safety"],
    ["Compatibility", "#patches"],
    ["FAQ", "#faq"],
    ["Docs", PRODUCT.docsUrl],
  ];
  return (
    <div className="site">
      <header className="mast">
        <nav
          aria-label="Main"
          className="frame"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              setOpen(false);
              menu.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setOpen(false);
          }}
        >
          <a href="/" className="wordmark">
            <SoroqMark />
            soroq
          </a>
          <button
            ref={menu}
            className="toggle"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
            onPointerDown={() => menu.current?.focus()}
          >
            {open ? <X /> : <Menu />}
          </button>
          <div id="navigation" className={open ? "links expanded" : "links"}>
            {links.map(([label, href]) => (
              <a href={href} key={label} onClick={() => setOpen(false)}>
                {label}
                {href === PRODUCT.docsUrl && <ArrowUpRight size={15} />}
              </a>
            ))}
          </div>
          <div className="account">
            <a href={PRODUCT.consoleUrl}>Sign in</a>
            <a href={START} className="action dark">
              Get started <ArrowRight size={16} />
            </a>
          </div>
        </nav>
      </header>
      <main>
        <section className="intro frame">
          <div className="pitch">
            <a className="version" href={PRODUCT.docsUrl + "product-status"}>
              <span /> Soroq CLI {PRODUCT.cliVersion} <ChevronRight size={14} />
            </a>
            <h1>
              Ship Flutter fixes
              <br />
              <em>over the air.</em>
            </h1>
            <p>
              Send signed Dart patches without waiting for a new store release.
              Roll out gradually and roll back with one command.
            </p>
            <div className="actions">
              <a className="action primary" href={START}>
                Get started <ArrowRight size={18} />
              </a>
              <a className="action" href={PRODUCT.docsUrl}>
                <BookOpen size={18} /> Read docs
              </a>
            </div>
            <div className="platforms">
              <span>Works with</span>
              <a href={PRODUCT.docsUrl + "ios-quickstart"}>
                <AppleLogo className="size-4" /> iOS
              </a>
              <a href={PRODUCT.docsUrl + "android-quickstart"}>
                <AndroidLogo className="size-5" /> Android
              </a>
            </div>
          </div>
          <img
            className="stack"
            src="/patch-stack.webp"
            width="1254"
            height="1254"
            fetchPriority="high"
            alt=""
          />
        </section>
        <div className="capabilities">
          <div className="frame">
            {[
              {
                Icon: ShieldCheck,
                title: "Signed patches",
                text: "Devices verify each patch before it runs.",
              },
              {
                Icon: SlidersHorizontal,
                title: "Staged rollouts",
                text: "Choose what percentage of users get a fix.",
              },
              {
                Icon: RotateCcw,
                title: "Automatic rollback",
                text: "Recover the last working build if a patch fails to launch.",
              },
            ].map(({ Icon, title, text }) => (
              <div className="feature" key={title}>
                <Icon strokeWidth={1.7} size={25} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <Section
          id="how"
          eyebrow="How it works"
          title="From release to rollback"
        >
          <HowItWorks />
        </Section>

        {/* Safety: dark band */}
        <section
          id="safety"
          data-comment="Safety"
          className="band scroll-mt-20 bg-[#131316] py-32 text-white"
        >
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mx-auto mb-14 max-w-2xl text-center text-3xl font-display text-balance md:text-4xl">
              How Soroq handles a failed patch
            </h2>
            <SafetyShelf />
          </div>
        </section>

        {/* What fits in a patch */}
        <Section
          id="patches"
          eyebrow="What you can patch"
          title="What can you patch?"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <PatchList title="In a patch" items={IN_A_PATCH} mark="✔" />
            <PatchList
              title="In a store release"
              items={IN_THE_STORE}
              mark="–"
              muted
            />
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            Soroq checks this for you and refuses a patch that can’t work.{" "}
            <a
              href={`${PRODUCT.docsUrl}compatibility-limitations`}
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              See the full list
            </a>
          </p>
        </Section>

        {/* Platforms */}
        <Section eyebrow="Platforms" title="One CLI for both platforms">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                name: "Android",
                Logo: AndroidLogo,
                body: "App bundles and APKs, flavors and obfuscated builds. The full cycle, from patch to rollback, passed on a real Pixel 7.",
              },
              {
                name: "iOS",
                Logo: AppleLogo,
                body: "A signed IPA from one command, obfuscated builds included. The full cycle, from patch to rollback, passed on a real iPhone 15 Pro.",
              },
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
        <Section
          id="docs"
          eyebrow="Developer experience"
          title="Set up Soroq in three commands"
        >
          <DevSequence />
        </Section>

        {/* FAQ */}
        <Section
          id="faq"
          eyebrow="FAQ"
          title="Before you ship your first patch"
        >
          <div className="divide-hairline-y divide-zinc-200 hairline-y border-zinc-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium transition-colors duration-150 hover:text-zinc-600">
                  {f.q}
                  <span className="text-zinc-400 transition-transform duration-200 ease-out group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="faq-body mt-3 max-w-2xl text-sm text-zinc-500">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Section>

        {/* Final CTA */}
        <section
          id="start"
          data-comment="Final CTA"
          className="relative scroll-mt-20 overflow-hidden bg-zinc-50 py-32 text-center"
        >
          <div
            className="bg-grid pointer-events-none absolute inset-0"
            aria-hidden
          />
          <div className="relative px-6">
            <h2 className="text-4xl font-display text-balance md:text-5xl">
              Your next bug fix doesn’t have to wait
            </h2>
            <p className="mt-4 text-zinc-500">
              Install the CLI, add Soroq to your app, and make your next store
              build patchable.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CopyCommand command={PRODUCT.installCommand} />
              <a href={START} className={btnLight}>
                Read the guide
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer
        data-comment="Footer"
        className="hairline-t border-zinc-200 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-10 text-sm text-zinc-500">
          <span className="flex items-center gap-2 font-bold tracking-tight text-zinc-900">
            <SoroqMark className="size-5" />
            soroq
          </span>
          <div className="flex gap-6">
            <a href={PRODUCT.docsUrl} className={link}>
              Docs
            </a>
            <a href={PRODUCT.consoleUrl} className={link}>
              Console
            </a>
            <a href="https://github.com/soroq" className={link}>
              GitHub
            </a>
          </div>
          <span>© 2026 Soroq</span>
        </div>
      </footer>
    </div>
  );
}

const link = "-my-2 py-2 transition-colors duration-150 hover:text-zinc-950";
const btnLight =
  "rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-control transition-[background-color,scale] duration-150 ease-out hover:bg-zinc-50 active:scale-[0.96]";
const card = "rounded-xl border border-zinc-200 bg-white p-7";

function Section({
  id,
  eyebrow,
  title,
  body,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  body?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-comment={eyebrow}
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24"
    >
      <div className="kicker">{eyebrow}</div>
      <h2 className="max-w-xl text-3xl font-display text-balance md:text-4xl">
        {title}
      </h2>
      {body && <p className="mt-4 max-w-xl text-zinc-500">{body}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}

function PatchList({
  title,
  items,
  mark,
  muted,
}: {
  title: string;
  items: string[];
  mark: string;
  muted?: boolean;
}) {
  return (
    <div className={card}>
      <h3 className="font-medium">{title}</h3>
      <ul className="mt-4 space-y-3 text-zinc-600">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              aria-hidden
              className={muted ? "text-zinc-400" : "text-blue-700"}
            >
              {mark}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
