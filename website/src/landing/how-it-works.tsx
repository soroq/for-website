import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { TypedLines } from "./typed-lines";

// Commands and output lines are the CLI's own (v0.17.1), shortened. The app is an example.
const steps = (percent: number) => [
  {
    title: "Release",
    body: "Build the version you send to the store. Soroq keeps a record of it.",
    cmd: "soroq release --platforms=android",
    out: ["release_artifact: .soroq/releases/…/app-release.aab"],
  },
  {
    title: "Patch",
    body: "Fix the Dart code, then build the patch. Soroq lists exactly what changed.",
    cmd: "soroq patch --platforms=android",
    out: ["changed patchable (1):", "  package:my_app/cart.dart::Cart::total"],
  },
  {
    title: "Roll out",
    body: "Drag the slider to preview a staged rollout.",
    cmd: `soroq patch --platforms=android --rollout ${percent}`,
    out: ["hosted freehand patch published", `  rollout_percent: ${percent}`],
  },
  {
    title: "Watch",
    body: "See how many devices started the patch, how many failed, and why.",
    cmd: "soroq analytics",
    out: [
      "PATCH  CHANNEL  BOOTED  FAILED  SUCCESS",
      "#1     stable   48      0       100%",
    ],
  },
  {
    title: "Roll back",
    body: "Return devices to the store build whenever you need to.",
    cmd: "soroq rollback android",
    out: ["Rolled back patch my_app-stable-patch-1", "rolled_back: yes"],
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [percent, setPercent] = useState(10);
  const sequence = steps(percent);
  const s = sequence[active];
  const rollout = active === 2;
  const ref = useRef(null);
  // Types the first command once the terminal is on screen; after that, clicking a step replays.
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div className="grid items-start gap-12 md:grid-cols-[1fr_1.1fr]">
      <ol className="hairline-t border-zinc-200">
        {sequence.map((step, i) => (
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
              <span className="font-medium text-zinc-800 transition-colors duration-150 group-hover:text-zinc-500">
                {step.title}
              </span>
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

      <div className="relative min-w-0">
        <div className="relative overflow-hidden rounded-xl bg-white shadow-floating">
          <div className="hairline-b border-zinc-100 px-4 py-3">
            <span className="font-mono text-xs text-zinc-400">
              ~/my_flutter_app
            </span>
          </div>
          <div
            ref={ref}
            className="relative min-h-40 [overflow-wrap:anywhere] p-5 font-mono text-[13px] leading-6"
          >
            <TypedLines
              key={active}
              play={inView}
              instant={rollout}
              lines={[
                { text: s.cmd, tone: "cmd" },
                ...s.out.map((t) => ({
                  text: t,
                  tone: t.startsWith("✔")
                    ? ("ok" as const)
                    : ("muted" as const),
                })),
              ]}
            />
          </div>
        </div>
        {rollout && (
          <div className="rollout">
            <label htmlFor="rollout-percent">
              Example rollout <strong>{percent} of 100 devices</strong>
            </label>
            <input
              id="rollout-percent"
              type="range"
              min="1"
              max="100"
              value={percent}
              aria-valuetext={percent + "%"}
              onChange={(event) => setPercent(event.target.valueAsNumber)}
            />
            <div className="devices" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <span key={i} data-selected={(i * 37) % 100 < percent} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
