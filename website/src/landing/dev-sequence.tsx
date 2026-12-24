
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TypedLines, type Line } from "./typed-lines";

// PLACEHOLDER: command output is illustrative, not real CLI output.
const STEPS: { cmd: string; title: string; body: string; out: Line[] }[] = [
  {
    cmd: "soroq setup",
    title: "Install the toolchain",
    body: "Installs the matching engine and frontend from a signed toolchain catalog.",
    out: [{ text: "✔ Installed engine for Flutter 3.44.9", tone: "ok" }],
  },
  {
    cmd: "soroq doctor",
    title: "Check your project",
    body: "Tells you exactly what’s unsupported, before you build.",
    out: [
      { text: "✔ Android: supported", tone: "ok" },
      { text: "✔ iOS: supported", tone: "ok" },
    ],
  },
  {
    cmd: "soroq flutter use 3.44.9",
    title: "Pin your Flutter version",
    body: "One exact version in soroq.lock. No ranges.",
    out: [{ text: "✔ Pinned 3.44.9 in soroq.lock", tone: "ok" }],
  },
];

const STEP_MS = 2200;

// Steps run in order once on screen: active card highlights, the line fills, the terminal types that step.
// Clicking a card jumps to it.
export function DevSequence() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || step >= STEPS.length - 1) return;
    const id = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [inView, step]);

  return (
    <div ref={ref} className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => {
          const state = !inView ? "idle" : i < step ? "done" : i === step ? "active" : "idle";
          return (
            <button
              key={s.cmd}
              onClick={() => setStep(i)}
              className={`relative flex flex-col items-start rounded-2xl bg-white p-6 text-left transition-shadow duration-200 ${
                state === "active"
                  ? "shadow-[0_0_0_1px_var(--color-accent),0_4px_10px_-4px_rgb(0_0_0/0.1)]"
                  : "shadow-raised hover:shadow-raised-hover"
              }`}
            >
              <span className="mb-4">
                <span
                  className={`grid size-5 place-items-center rounded-full border text-[10px] transition-colors duration-200 ${
                    state === "idle" ? "border-zinc-300 bg-white text-zinc-400" : "border-accent bg-accent text-white"
                  }`}
                >
                  {state === "done" ? "✔" : i + 1}
                </span>
              </span>
              <p className="font-medium">{s.title}</p>
              <p className="mt-1 text-sm text-zinc-500">{s.body}</p>
              <code className="mt-4 block font-mono text-xs text-zinc-400">❯ {s.cmd}</code>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl bg-zinc-950 shadow-floating">
        <div className="hairline-b border-white/10 px-4 py-3">
          <span className="font-mono text-xs text-zinc-500">~/my_flutter_app</span>
        </div>
        <div className="h-32 p-5 font-mono text-[13px] leading-6 text-zinc-200 [&_.text-emerald-600]:text-emerald-400">
          <TypedLines key={step} play={inView} lines={[{ text: STEPS[step].cmd, tone: "cmd" }, ...STEPS[step].out]} />
        </div>
      </div>
    </div>
  );
}
