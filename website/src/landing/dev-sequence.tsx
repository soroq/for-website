import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PRODUCT } from "@/lib/productConstants";
import { TypedLines, type Line } from "./typed-lines";

// Output lines are the CLI's own (v0.17.1), shortened.
const STEPS: { cmd: string; title: string; body: string; out: Line[] }[] = [
  {
    cmd: "soroq setup --platforms=android,ios",
    title: "Install the build tools",
    body: "Downloads the engine for each platform and checks its signature.",
    out: [
      {
        text: "verified pair: build_mode=release tier=production",
        tone: "muted",
      },
      { text: "android ready", tone: "ok" },
      { text: "ios ready", tone: "ok" },
    ],
  },
  {
    cmd: "soroq init",
    title: "Add Soroq to your app",
    body: "Writes the config and adds the package. You write no Dart code.",
    out: [
      { text: "Wrote soroq.yaml", tone: "ok" },
      { text: "Added soroq_flutter dependency to pubspec.yaml", tone: "ok" },
    ],
  },
  {
    cmd: "soroq doctor",
    title: "Check the project",
    body: "Lists what is ready and tells you how to fix the rest.",
    out: [
      {
        text: `✓ soroq_flutter version: ^${PRODUCT.packages.soroqFlutter}`,
        tone: "ok",
      },
      { text: "✓ Engine toolchain: 2 installed + signature-valid", tone: "ok" },
      { text: "status: ready", tone: "muted" },
    ],
  },
];

const STEP_MS = 2200;

// Steps run in order once on screen: active card highlights, the line fills, the terminal types that step.
// Clicking a card jumps to it.
export function DevSequence() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [manual, setManual] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (manual || reduce || !inView || step >= STEPS.length - 1) return;
    const id = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [inView, step, manual, reduce]);

  return (
    <div ref={ref} className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => {
          const state = !inView
            ? "idle"
            : i < step
              ? "done"
              : i === step
                ? "active"
                : "idle";
          return (
            <button
              key={s.cmd}
              aria-pressed={i === step}
              onClick={() => {
                setManual(true);
                setStep(i);
              }}
              className={`relative flex flex-col items-start rounded-2xl bg-white p-6 text-left transition-shadow duration-200 ${
                state === "active"
                  ? "shadow-[0_0_0_1px_var(--color-accent),0_4px_10px_-4px_rgb(0_0_0/0.1)]"
                  : "shadow-raised hover:shadow-raised-hover"
              }`}
            >
              <span className="mb-4">
                <span
                  className={`grid size-5 place-items-center rounded-full border text-[10px] transition-colors duration-200 ${
                    state === "idle"
                      ? "border-zinc-300 bg-white text-zinc-400"
                      : "border-accent bg-accent text-white"
                  }`}
                >
                  {state === "done" ? "✔" : i + 1}
                </span>
              </span>
              <p className="font-medium">{s.title}</p>
              <p className="mt-1 text-sm text-zinc-500">{s.body}</p>
              <code className="mt-4 block max-w-full break-words font-mono text-xs text-zinc-500">
                ❯ {s.cmd}
              </code>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl bg-zinc-950 shadow-floating">
        <div className="hairline-b border-white/10 px-4 py-3">
          <span className="font-mono text-xs text-zinc-500">
            ~/my_flutter_app
          </span>
        </div>
        <div className="min-h-40 overflow-x-auto p-5 font-mono text-[13px] leading-6 text-zinc-200 [&_.text-emerald-600]:text-emerald-400">
          <TypedLines
            key={step}
            play={inView}
            lines={[{ text: STEPS[step].cmd, tone: "cmd" }, ...STEPS[step].out]}
          />
        </div>
      </div>
    </div>
  );
}
