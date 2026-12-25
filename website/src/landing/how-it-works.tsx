import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BatteryFull,
  Check,
  CircleAlert,
  CodeXml,
  RotateCcw,
  Signal,
  Terminal,
  Wifi,
  Zap,
} from "lucide-react";
import { AndroidLogo, AppleLogo } from "./platform-logos";
import "./patch-demo.css";

type Phase = "ready" | "sending" | "launching" | "patched" | "reverting" | "restored";

const STATES = {
  ready: "Discount missing",
  sending: "Verifying patch…",
  launching: "Relaunching app…",
  patched: "Discount applied",
  reverting: "Restoring store build…",
  restored: "Original total restored",
};

const TRANSITIONS: Partial<Record<Phase, Phase>> = {
  sending: "launching",
  launching: "patched",
  reverting: "restored",
};

function Checkout({ phase, ios }: { phase: Phase; ios: boolean }) {
  const fixed = phase === "patched" || phase === "reverting";
  const pending = phase in TRANSITIONS;
  return (
    <div className="sim-device" data-ios={ios} data-phase={phase}>
      <div className="handset">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span />
          <Signal size={13} />
          <Wifi size={13} />
          <BatteryFull size={17} />
        </div>
        <div className="checkout">
          <p>Checkout</p>
          <div className="ticket">
            <svg viewBox="0 0 220 86" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="220" height="86" fill="#d6e2ff" />
              <circle cx="152" cy="30" r="20" fill="#fffdf5" />
              <path d="M0 35L35 17L86 48L117 30L174 54L198 22L220 38V86H0Z" fill="#849ecd" />
              <path d="M0 61L26 54L75 12L114 51L131 41L187 64L220 48V86H0Z" fill="#3f63ac" />
              <path d="M46 37L75 12L105 42L83 30L80 38L69 23L61 32L62 28Z" fill="#edf4ff" />
              <path d="M0 39L56 63L90 51L131 74L178 54L194 57L220 36V86H0Z" fill="#1d3a74" />
              <path d="M0 54L47 69L115 78L154 68L190 73L220 61V86H0Z" fill="#102650" />
            </svg>
            <b>Alpine day pass</b>
          </div>
          <dl>
            <div>
              <dt>2 × $60.00</dt>
              <dd>$120.00</dd>
            </div>
            <div>
              <dt>Discount</dt>
              <dd>−$20.00</dd>
            </div>
            <div className="order-total">
              <dt>Total</dt>
              <dd key={String(fixed)}>{fixed ? "$100.00" : "$120.00"}</dd>
            </div>
          </dl>
        </div>
        <div className="phone-message" role="status" aria-atomic="true">
          {pending ? (
            <span className="loader" />
          ) : fixed ? (
            <Check size={15} />
          ) : phase === "restored" ? (
            <RotateCcw size={14} />
          ) : (
            <CircleAlert size={14} />
          )}
          {STATES[phase]}
          <span className="sr-only">. Total {fixed ? "$100" : "$120"}.</span>
        </div>
      </div>
    </div>
  );
}

// The simulator only changes local state. The sample device is in the
// selected cohort and automatically relaunches after a verified download.
export function HowItWorks() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [ios, setIos] = useState(false);
  const [percent, setPercent] = useState(10);
  const reduce = useReducedMotion();
  const pending = phase in TRANSITIONS;
  const applied = phase === "patched";
  const platform = ios ? "ios" : "android";

  useEffect(() => {
    const next = TRANSITIONS[phase];
    if (!next) return;
    const timer = window.setTimeout(() => setPhase(next), reduce ? 0 : 860);
    return () => window.clearTimeout(timer);
  }, [phase, reduce]);

  function run() {
    if (!pending) setPhase(applied ? "reverting" : "sending");
  }

  return (
    <div className="simulator">
      <div className="sim-settings">
        <div className="sim-toolbar">
          <span>
            <CodeXml size={18} /> lib/cart.dart
          </span>
          <div className="segments" role="group" aria-label="Demo platform">
            <button aria-pressed={!ios} disabled={pending || applied} onClick={() => setIos(false)}>
              <AndroidLogo className="size-4" />
              Android
            </button>
            <button aria-pressed={ios} disabled={pending || applied} onClick={() => setIos(true)}>
              <AppleLogo className="size-3.5" />
              iOS
            </button>
          </div>
        </div>
        <div className="diff">
          <code>
            <span>−</span> return subtotal;
          </code>
          <code>
            <span>+</span> return subtotal - discount;
          </code>
        </div>
        <div className="rollout">
          <label htmlFor="rollout-percent">
            Rollout <strong>{percent}%</strong>
          </label>
          <input
            id="rollout-percent"
            type="range"
            min="1"
            max="100"
            value={percent}
            aria-valuetext={percent + "% of sample devices"}
            disabled={pending || applied}
            onChange={(event) => setPercent(event.target.valueAsNumber)}
            style={{ "--percent": ((percent - 1) / 99) * 100 + "%" } as CSSProperties}
          />
          <div className="devices" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} data-selected={(i * 37) % 100 < percent} />
            ))}
          </div>
          <p>{percent} of 100 sample devices selected.</p>
        </div>
      </div>
      <Checkout phase={phase} ios={ios} />
      <div className="sim-run">
        <code>
          <Terminal size={16} />
          {applied || phase === "reverting" ? (
            "soroq rollback " + platform
          ) : (
            <span>
              soroq patch --platforms={platform}{" "}
              <span className="whitespace-nowrap">--rollout {percent}</span>
            </span>
          )}
        </code>
        <button
          type="button"
          aria-disabled={pending}
          onClick={run}
          className={applied || phase === "reverting" ? "action" : "action primary"}
        >
          {pending ? <span className="loader" /> : applied ? <RotateCcw size={17} /> : <Zap size={17} />}
          {pending
            ? phase === "reverting"
              ? "Restoring…"
              : "Applying…"
            : applied
              ? "Roll back"
              : "Run patch"}
        </button>
        {applied || phase === "restored" || phase === "reverting" ? (
          <a className="inline-link sim-caption" href="#start">
            Try it in your app <ArrowRight size={15} />
          </a>
        ) : (
          <span className="sim-caption">In-browser simulation. No account needed.</span>
        )}
      </div>
    </div>
  );
}
