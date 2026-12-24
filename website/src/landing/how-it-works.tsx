
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TypedLines } from "./typed-lines";

const STEPS = [
  {
    title: "Release",
    body: "Register the build you shipped to the store.",
    cmd: "soroq release ios",
    out: ["✔ Registered release 1.4.0 (ios)", "✔ Pinned Flutter 3.44.9 in soroq.lock"],
  },
  {
    title: "Patch",
    body: "Publish a Dart code, asset or config change against it.",
    cmd: "soroq patch ios",
    out: ["✔ Built patch #42 against release 1.4.0 (18 KB)", "✔ Signed with Ed25519"],
  },
  {
    title: "Roll out",
    body: "Ship to a channel, to a percentage of devices.",
    cmd: "soroq patch ios --channel stable --rollout 10",
    out: ["✔ Rolling out patch #42 to 10% of stable"],
  },
  {
    title: "Monitor",
    body: "Boot success, crashes and refusals per patch, per platform.",
    cmd: "soroq analytics",
    out: ["patch #42   boots 4,812   crashes 0   refusals 0"],
  },
  {
    title: "Roll back",
    body: "Server-side, whenever you need it. Optionally verified.",
    cmd: "soroq rollback --verify",
    out: ["✔ Rolled back patch #42", "✔ Verified: devices back on release 1.4.0"],
  },
];

// PLACEHOLDER: command output is illustrative, not real CLI output.
export function HowItWorks() {
  const [active, setActive] = useState(0);
  const s = STEPS[active];
  const ref = useRef(null);
  // Types the first command once the terminal is on screen; after that, clicking a step replays.
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div className="grid items-start gap-12 md:grid-cols-[1fr_1.1fr]">
      <ol className="hairline-t border-zinc-200">
        {STEPS.map((step, i) => (
          <li key={step.title} className="hairline-b border-zinc-200">
            <button
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className="group flex w-full items-center gap-3 py-4 text-left"
            >
              <span
                className={`size-2.5 rounded-full border transition-colors duration-150 ${
                  i === active ? "border-accent bg-accent" : "border-zinc-300"
                }`}
              />
              <span className="font-mono text-sm uppercase tracking-[0.12em] text-zinc-800 transition-colors duration-150 group-hover:text-zinc-500">{step.title}</span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <p className="overflow-hidden pl-[22px] text-sm text-zinc-500">
                <span className="block pb-4">{step.body}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="relative">
        <div className="relative overflow-hidden rounded-xl bg-white shadow-floating">
          <div className="hairline-b border-zinc-100 px-4 py-3">
            <span className="font-mono text-xs text-zinc-400">~/my_flutter_app</span>
          </div>
          <div ref={ref} className="relative h-40 p-5 font-mono text-[13px] leading-6">
            <TypedLines
              key={active}
              play={inView}
              lines={[{ text: s.cmd, tone: "cmd" }, ...s.out.map((t) => ({ text: t, tone: t.startsWith("✔") ? ("ok" as const) : ("muted" as const) }))]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
