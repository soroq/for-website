
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export type Line = { text: string; tone?: "cmd" | "ok" | "muted" };

const TICK = 28; // ms per typed character
const AFTER_CMD = 10; // ticks of "executing" pause after a command
const AFTER_OUT = 5; // ticks between output lines

// Types each command char by char, then reveals its output lines. Remount (change `key`) to replay.
// `instant` renders the finished output with no typing (already-seen intros).
export function TypedLines({ lines, play, instant }: { lines: Line[]; play: boolean; instant?: boolean }) {
  const reduce = useReducedMotion();
  const total = lines.reduce((t, l) => t + (l.tone === "cmd" ? l.text.length + AFTER_CMD : AFTER_OUT), 0);
  const [n, setN] = useState(instant ? total : 0);
  const done = n >= total;

  useEffect(() => {
    if (!play || done) return;
    const id = setInterval(() => setN((c) => (reduce ? total : c + 1)), TICK);
    return () => clearInterval(id);
  }, [play, done, reduce, total]);

  let budget = n;
  const shown: (Line & { typing?: boolean })[] = [];
  for (const l of lines) {
    if (budget <= 0) break;
    if (l.tone === "cmd") {
      shown.push({ ...l, text: l.text.slice(0, budget), typing: budget < l.text.length + AFTER_CMD });
      budget -= l.text.length + AFTER_CMD;
    } else {
      shown.push(l);
      budget -= AFTER_OUT;
    }
  }

  return (
    <div>
      <p className="sr-only">{lines.map((l) => l.text).join(". ")}</p>
      {shown.map((l, i) => (
        <p key={i} aria-hidden className={l.tone === "ok" ? "text-emerald-600" : l.tone === "muted" ? "text-zinc-500" : ""}>
          {l.tone === "cmd" && <span className="text-zinc-400">❯ </span>}
          {l.text}
          {l.typing && <Caret />}
        </p>
      ))}
      {(done || n === 0) && (
        <p aria-hidden>
          <span className="text-zinc-400">❯ </span>
          <Caret />
        </p>
      )}
    </div>
  );
}

function Caret() {
  return <span className="caret ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-zinc-400" />;
}
