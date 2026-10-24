
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TypedLines } from "./typed-lines";

// Hero story, decided in /proto/phone (see DESIGN-DECISIONS.md): the developer runs one command,
// the signed patch travels to the phone, the broken total rolls to the fixed one, and a counter
// keeps the scene alive. One loud beat (the roll); everything else is quiet. Plays once per session.
const PHASES: [string, number][] = [
  ["idle", 400],
  ["broken", 900],
  ["type", 1700],
  ["send", 700],
  ["roll", 700],
  ["done", 0],
];
const LAST = PHASES.length - 1;
const ease = [0.23, 1, 0.32, 1] as const;
const BOUNCE = 0.3;
const STAGGER = 0.04; // s between rolling digits
const DEVICES = 12408;

const LINES = [
  { text: "soroq patch ios --release 1.4.0", tone: "cmd" as const },
  { text: "✔ signed ed25519:3f2a…c91e", tone: "ok" as const },
  { text: "✔ sha256 9f3c…a210 · 18 KB", tone: "ok" as const },
  { text: "→ rolling out to stable", tone: "muted" as const },
];

export function HeroPhone() {
  const reduce = useReducedMotion();
  // null until mounted: whether the intro plays depends on sessionStorage, and guessing would flash.
  const [step, setStep] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [skipped, setSkipped] = useState(false); // intro already seen this session, or reduced motion
  const stage = useRef<HTMLDivElement>(null);
  const visible = useFullyVisible(stage);

  useEffect(() => {
    if (run === 0 && (reduce || sessionStorage.getItem("soroq-intro"))) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after mount
      setSkipped(true);
      setStep(LAST);
      return;
    }
    sessionStorage.setItem("soroq-intro", "1");
    setSkipped(false);
    setStep(0);
  }, [run, reduce]);

  useEffect(() => {
    if (step === null || step >= LAST || !visible) return;
    const id = setTimeout(() => setStep((s) => (s ?? 0) + 1), PHASES[step][1]);
    return () => clearTimeout(id);
  }, [step, visible]);

  const s = step ?? 0;
  const at = (name: string) => step !== null && s >= PHASES.findIndex((p) => p[0] === name);
  const instant = skipped;

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={stage}
        role="img"
        aria-label="A developer runs soroq patch in a terminal; the signed patch reaches a Flutter app whose checkout total was broken, and the total is fixed."
        className="flex select-none items-center"
      >
        {/* Terminal */}
        <div className="hidden w-[330px] overflow-hidden rounded-xl bg-white text-left shadow-floating md:block">
          <div className="hairline-b border-zinc-100 px-4 py-3 font-mono text-xs text-zinc-400">~/checkout_app</div>
          <div className="h-36 p-5 font-mono text-[12px] leading-6">
            {step !== null && <TypedLines key={run} lines={LINES} play={at("type")} instant={instant} />}
          </div>
        </div>

        {/* The patch travels from the terminal to the phone */}
        <div aria-hidden className="relative mx-3 hidden h-px w-20 bg-zinc-200 md:block">
          <motion.div className="absolute inset-0 origin-left bg-zinc-900" initial={false} animate={{ scaleX: at("send") ? 1 : 0 }} transition={{ duration: instant ? 0 : 0.55, ease }} />
          <motion.span
            className="absolute -top-[3px] left-0 size-[7px] rounded-full bg-zinc-900"
            initial={false}
            animate={{ x: at("send") ? 74 : 0, opacity: step !== null && PHASES[s][0] === "send" ? 1 : 0 }}
            transition={{ duration: 0.55, ease }}
          />
        </div>

        {/* Phone */}
        <div className="relative h-[460px] w-[230px] shrink-0 rounded-[44px] bg-zinc-900 p-2.5 shadow-floating">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[34px] bg-white px-4 pt-9 text-left text-zinc-900">
            <div className="absolute top-3 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-zinc-900" />
            <p className="mb-1 h-4 font-mono text-[10px] text-red-600">{at("broken") && !at("roll") && "✖ checkout failing"}</p>
            <p className="text-xs text-zinc-400">Cart</p>
            <p className="mb-3 text-lg font-semibold tracking-tight">Checkout</p>
            {["Sneakers", "Socks"].map((item, i) => (
              <div key={item} className="flex justify-between hairline-b border-zinc-100 py-2 text-sm">
                <span className="text-zinc-500">{item}</span>
                <span className="tabular-nums">${i ? "8.00" : "40.00"}</span>
              </div>
            ))}
            <div className="mt-4 h-16">{step !== null && (at("roll") ? <FixedRow animateIn={!instant} /> : <BugRow shake={PHASES[s][0] === "broken"} />)}</div>
            <div className="mt-auto mb-6 rounded-xl bg-zinc-900 py-2.5 text-center text-sm font-medium text-white">Pay</div>
          </div>
        </div>
      </div>

      <div className="flex h-5 items-center gap-4 font-mono text-[11px] text-zinc-500">
        {at("roll") && <Devices instant={instant} />}
        <button
          onClick={() => setRun((r) => r + 1)}
          disabled={step !== LAST}
          className="-my-2 px-2 py-2 text-zinc-400 transition-[color,scale] duration-150 ease-out hover:text-zinc-700 active:scale-[0.96] disabled:opacity-0"
        >
          ↻ Replay
        </button>
      </div>
    </div>
  );
}

function BugRow({ shake }: { shake: boolean }) {
  return (
    <motion.div animate={shake ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }} transition={{ duration: 0.32, ease: "easeOut" }} className="rounded-xl bg-red-50 p-3 text-sm">
      <div className="flex justify-between">
        <span className="text-zinc-600">Total</span>
        <span className="font-semibold tabular-nums text-red-600">NaN</span>
      </div>
      <p className="mt-1 text-xs text-red-600/80">Users can’t pay</p>
    </motion.div>
  );
}

// The one loud beat: digits roll in with a little overshoot, the row settles from 0.96, one sheen passes.
function FixedRow({ animateIn }: { animateIn: boolean }) {
  return (
    <motion.div
      initial={animateIn ? { scale: 0.96 } : false}
      animate={{ scale: 1 }}
      transition={{ type: "spring", visualDuration: 0.45, bounce: BOUNCE }}
      className="relative overflow-hidden rounded-xl bg-emerald-50 p-3 text-sm"
    >
      <div className="flex justify-between">
        <span className="text-zinc-600">Total</span>
        <span className="relative inline-flex h-[1.25em] overflow-hidden font-semibold leading-[1.25em] tabular-nums text-emerald-600">
          <AnimatePresence initial={animateIn}>
            {"$48.00".split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ type: "spring", visualDuration: 0.35, bounce: BOUNCE, delay: i * STAGGER }}
              >
                {ch}
              </motion.span>
            ))}
          </AnimatePresence>
        </span>
      </div>
      <p className="mt-1 text-xs text-emerald-600/80">Fixed by patch #42</p>
      {animateIn && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent"
          initial={{ x: "-120%" }}
          animate={{ x: "420%" }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  );
}

// Keeps the scene alive after the fix: devices picking up the patch.
function Devices({ instant }: { instant: boolean }) {
  const [n, setN] = useState(instant ? DEVICES : 0);
  useEffect(() => {
    if (instant) return;
    const c = animate(0, DEVICES, { duration: 2.5, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [instant]);
  return <span className="tabular-nums">{n.toLocaleString("en-US")} devices patched</span>;
}

// True once the whole element is on screen (or as much of it as the viewport can hold, on short screens).
// Latches: after the story has started, scrolling away doesn't pause it.
function useFullyVisible(ref: React.RefObject<HTMLElement | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const threshold = Math.min(1, (innerHeight * 0.95) / el.offsetHeight);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= threshold - 0.01) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: [threshold - 0.01, threshold] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}
