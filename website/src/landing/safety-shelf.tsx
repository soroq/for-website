
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { GuardVisual, RollbackVisual, SignedVisual, VersionVisual } from "./safety-visuals";

const FEATURES = [
  { key: "rollback", title: "Automatic rollback", body: "A patched launch that crashes before first frame rolls back on its own. A known-bad patch is never downloaded again, and you can roll back server-side at any time.", Visual: RollbackVisual, x: 0, y: 0 },
  { key: "signed", title: "Signed and bound", body: "Ed25519 manifests. Each device checks the signature, the SHA-256, and that the patch belongs to this exact release, runtime and channel. Missing trust fails closed.", Visual: SignedVisual, x: 700, y: -140 },
  { key: "guards", title: "Fail-closed build guards", body: "Unsupported shapes like add-to-app or multi-engine iOS hosts are refused before anything is built.", Visual: GuardVisual, x: 1400, y: 20 },
  { key: "versions", title: "Exact Flutter versions", body: "A patch compiles against one engine and one Dart revision, pinned in soroq.lock. No ranges, no guessing.", Visual: VersionVisual, x: 2100, y: -120 },
];

const STAGE_LIGHT = "radial-gradient(70% 55% at 50% 0%, rgb(255 255 255 / 0.06), transparent), radial-gradient(50% 45% at 50% 100%, rgb(93 227 255 / 0.06), transparent)";

export function SafetyShelf() {
  const [active, setActive] = useState("rollback");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const current = FEATURES.find((f) => f.key === active)!;

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-[1fr_1.6fr]">
      <ul className="space-y-1">
        {FEATURES.map((f) => {
          const on = f.key === active;
          return (
            <li key={f.key}>
              <button
                onMouseEnter={() => setActive(f.key)}
                onClick={() => setActive(f.key)}
                aria-pressed={on}
                className={`w-full rounded-xl px-4 py-3.5 text-left transition-[background-color,box-shadow] duration-150 ease-out ${
                  on ? "bg-white/[0.06] shadow-ring-dark-strong" : "hover:bg-white/[0.03]"
                }`}
              >
                <span className={`font-medium ${on ? "text-white" : "text-zinc-300"}`}>{f.title}</span>
                <span className={`mt-1.5 block text-sm ${on ? "text-zinc-400" : "text-zinc-500"}`}>{f.body}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#212126] shadow-[inset_0_1px_0_rgb(255_255_255/0.025),inset_0_0_0_1px_rgb(255_255_255/0.025)]">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: STAGE_LIGHT }} />
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_70%,transparent)]">
          <div
            className="absolute left-1/2 top-1/2 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ transform: `translate(${-current.x}px, ${-current.y}px)` }}
          >
            {FEATURES.map((f) => (
              <div
                key={f.key}
                inert={f.key !== active}
                data-on={inView && f.key === active}
                style={{ left: f.x, top: f.y }}
                className={`absolute h-[380px] w-[min(600px,82vw)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
                  f.key === active ? "opacity-100" : "opacity-40"
                }`}
              >
                <f.Visual />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
