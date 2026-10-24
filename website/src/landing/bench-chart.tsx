
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

// Bars grow once when the chart is on screen, Soroq after the comparison, then the speed-up label fades in.
export function BenchChart({ rows }: { rows: { name: string; them: number; us: number }[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const show = inView || !!reduce;

  return (
    <div ref={ref} className="space-y-6">
      {rows.map((b, i) => {
        const delay = reduce ? 0 : i * 0.12;
        return (
          <div key={b.name} className="grid grid-cols-[110px_1fr] items-center gap-4 text-sm">
            <div>
              <p className="text-zinc-600">{b.name}</p>
              <motion.p
                className="text-xs font-medium tabular-nums text-accent"
                initial={false}
                animate={{ opacity: show ? 1 : 0 }}
                transition={{ duration: 0.3, delay: delay + 0.9 }}
              >
                {(b.them / b.us).toFixed(1)}× faster
              </motion.p>
            </div>
            <div className="space-y-1.5">
              <Bar pct={b.us / b.them} value={b.us} show={show} delay={delay + 0.25} className="bg-accent" />
              <Bar pct={1} value={b.them} show={show} delay={delay} className="bg-zinc-300" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Bar({ pct, value, show, delay, className }: { pct: number; value: number; show: boolean; delay: number; className: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-100">
        <motion.div
          className={`h-full origin-left rounded-full ${className}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: show ? pct : 0 }}
          transition={{ duration: 0.9, ease, delay }}
        />
      </div>
      <span className="w-14 text-right font-mono text-xs tabular-nums text-zinc-500">{value}</span>
    </div>
  );
}
