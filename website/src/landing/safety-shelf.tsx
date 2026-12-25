import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronRight, Fingerprint, RotateCcw, ScanLine, GitBranch } from "lucide-react";
import { GuardVisual, RollbackVisual, SignedVisual, VersionVisual } from "./safety-visuals";

const FEATURES = [
  {
    title: "Automatic rollback",
    body: "If a new patch prevents launch, the device returns to its last working version. You can also roll back the rollout from the CLI.",
    Visual: RollbackVisual,
    Icon: RotateCcw,
  },
  {
    title: "On-device verification",
    body: "The app checks the Ed25519 signature, file digest, build and channel. If any check fails, it keeps running the current code.",
    Visual: SignedVisual,
    Icon: Fingerprint,
  },
  {
    title: "Compatibility checks",
    body: "The CLI checks the project and rejects unsupported changes, such as native plugins or new assets, before publishing.",
    Visual: GuardVisual,
    Icon: ScanLine,
  },
  {
    title: "Pinned toolchain",
    body: "Soroq records the exact Flutter engine and Dart revision in soroq.lock so each patch uses the same tools as the original build.",
    Visual: VersionVisual,
    Icon: GitBranch,
  },
];

export function SafetyShelf() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.32 });
  return (
    <div className="safeguards">
      <div className="safety-options" role="group" aria-label="Release safeguards">
        {FEATURES.map(({ title, Icon, body }, i) => (
          <button key={title} onClick={() => setActive(i)} aria-pressed={active === i}>
            <Icon size={19} />
            <span>
              {title}
              <span className="safety-detail">
                <span>{body}</span>
              </span>
            </span>
            <ChevronRight size={17} />
          </button>
        ))}
      </div>
      <div className="safety-stage" ref={ref}>
        {FEATURES.map(({ title, Visual }, i) => (
          <div key={title} data-on={inView && active === i} inert={i !== active}>
            <Visual />
          </div>
        ))}
      </div>
    </div>
  );
}
