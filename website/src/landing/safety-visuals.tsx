import { PRODUCT } from "@/lib/productConstants";
import "./safety-visuals.css";

const at = (ms: number, more: Record<string, string | number> = {}) => ({ "--t": `${ms}ms`, ...more }) as React.CSSProperties;

const ICON = {
  rewind: "M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4",
  key: "M15 7a4 4 0 1 1-3.9 4.9L4 19v-3h3v-2h2l2.1-2.1A4 4 0 0 1 15 7Zm1.5 2.5h.01",
  phone: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 15h2",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  x: "M7 7l10 10M17 7L7 17",
};

function Icon({ d, className = "size-[18px]" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function Scene({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bv pointer-events-none relative grid h-full w-full select-none place-items-center" role="img" aria-label={label}>
      {children}
    </div>
  );
}

export function RollbackVisual() {
  return (
    <Scene label="Patch 43 crashes before first frame and the phone rolls back to patch 42 on its own">
      <div className="bv-fade relative flex h-[300px] w-[460px] items-center justify-center">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 460 300" aria-hidden>
          <path className="bv-path" d="M120 150 H190" pathLength={100} />
          <path className="bv-meteor" style={at(1700)} d="M120 150 H190" pathLength={100} />
        </svg>

        <div className="bv-in absolute left-[76px] top-[130px]" style={at(1500)}>
          <div className="bv-coin bv-glow grid size-10 place-items-center rounded-full text-zinc-400" style={at(1600)}>
            <Icon d={ICON.rewind} />
          </div>
        </div>

        <div className="bv-in relative" style={at(0)}>
          <div className="bv-float">
            <div className="bv-panel bv-glow relative h-[236px] w-[140px] rounded-[30px] p-[7px]" style={at(2100)}>
              <span className="bv-flash absolute inset-0 rounded-[30px]" style={at(900, { "--dur": "1100ms" })} />
              <div className="bv-well relative h-full w-full overflow-hidden rounded-[23px]">
                <span className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/10" />

                <div className="bv-panel bv-in absolute inset-x-2 top-6 rounded-xl px-3 py-2" style={at(250)}>
                  <div className="relative h-[18px]">
                    <span className="bv-value bv-out absolute inset-0" style={at(1650)}>Patch #43</span>
                    <span className="bv-in absolute inset-0" style={at(2100)}>
                      <span className="bv-value bv-text-accent" style={at(2100)}>Back on #42</span>
                    </span>
                  </div>
                </div>

                <div className="bv-blackout absolute inset-x-3 top-[72px] space-y-2">
                  <span className="block h-14 rounded-lg bg-white/[0.04]" />
                  <span className="block h-2 w-3/4 rounded-full bg-white/[0.06]" />
                  <span className="block h-2 w-1/2 rounded-full bg-white/[0.04]" />
                  <span className="block h-2 w-2/3 rounded-full bg-white/[0.04]" />
                </div>

                <span className="bv-in absolute left-1/2 top-[52%] -translate-x-1/2 text-[var(--red)]" style={at(900)}>
                  <span className="bv-out block" style={at(1650)}>
                    <Icon d={ICON.x} className="size-6" />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <span className="bv-label bv-in absolute left-[312px] top-[142px]" style={at(950)}>
          <span className="bv-out block" style={at(1650)}>
            <span className="bv-red" style={at(950)}>Crashed before first frame</span>
          </span>
        </span>
      </div>
    </Scene>
  );
}

export function SignedVisual() {
  const fromA = "M118 105 C170 105 170 150 210 150";
  const fromB = "M118 195 C170 195 170 150 210 150";
  const toDevice = "M270 150 H360";

  return (
    <Scene label="Patch 42 passes signature checks and reaches the device; patch 43 is refused at the seal">
      <div className="bv-fade relative h-[300px] w-[480px]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 480 300" aria-hidden>
          <path className="bv-path" d={fromA} pathLength={100} />
          <path className="bv-path" d={fromB} pathLength={100} />
          <path className="bv-path" d={toDevice} pathLength={100} />
          <path className="bv-meteor" style={at(600)} d={fromA} pathLength={100} />
          <path className="bv-meteor" style={at(1150)} d={toDevice} pathLength={100} />
          <path className="bv-meteor is-red is-stop" style={at(2000)} d={fromB} pathLength={100} />
        </svg>

        <div className="bv-panel bv-in absolute right-[362px] top-[93px] rounded-lg px-3 py-1" style={at(0)}>
          <span className="bv-value tabular-nums">#42</span>
        </div>

        <div className="bv-in absolute right-[362px] top-[183px]" style={at(80)}>
          <div className="bv-panel relative rounded-lg px-3 py-1">
            <span className="bv-flash absolute inset-0 rounded-lg" style={at(2550, { "--dur": "500ms", "--end": 1 })} />
            <span className="bv-value bv-red tabular-nums" style={at(2550)}>#43</span>
          </div>
        </div>

        <div className="bv-in absolute left-[210px] top-[120px]" style={at(150)}>
          <div className="bv-coin bv-glow grid size-[60px] place-items-center rounded-full text-zinc-300" style={at(1100)}>
            <span className="bv-flash absolute inset-0 rounded-full" style={at(2550, { "--dur": "700ms" })} />
            <Icon d={ICON.key} className="size-6" />
          </div>
          <p className="bv-label mt-2 text-center">Ed25519</p>
        </div>

        <div className="bv-in absolute left-[362px] top-[130px]" style={at(250)}>
          <div className="bv-coin bv-glow grid size-10 place-items-center rounded-full text-zinc-400" style={at(1650)}>
            <Icon d={ICON.phone} />
          </div>
        </div>
      </div>
    </Scene>
  );
}

const RINGS = [
  { size: 230, color: "#25252a" },
  { size: 172, color: "#29292e" },
  { size: 114, color: "#2d2d32" },
  { size: 56, color: "#313136" },
];

const DOTS = [
  { angle: 50, radius: 62 },
  { angle: 140, radius: 88 },
  { angle: 225, radius: 46 },
  { angle: 315, radius: 80, bad: true },
];

export function GuardVisual() {
  return (
    <Scene label="A pre-build scan finds an add-to-app host and refuses the build">
      <div className="bv-fade relative grid h-[300px] w-[460px] place-items-center">
        <div className="bv-in relative size-[230px]" style={at(0)}>
          {RINGS.map((ring) => (
            <span
              key={ring.size}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
              style={{ width: ring.size, height: ring.size, background: ring.color }}
            />
          ))}

          <span className="bv-sweep absolute inset-0 rounded-full" />

          {DOTS.map((dot) => {
            const radians = (dot.angle * Math.PI) / 180;
            const color = dot.bad ? "var(--red)" : "var(--accent)";
            return (
              <span
                key={dot.angle}
                className="bv-in absolute"
                style={{ left: 110 + dot.radius * Math.sin(radians), top: 110 - dot.radius * Math.cos(radians), ...at(200 + (dot.angle / 360) * 1600) }}
              >
                <span className="block size-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 calc(12px * var(--glow)) ${color}` }} />
                {dot.bad && (
                  <span className="bv-panel bv-value absolute left-4 top-[-5px] rounded-md px-2" style={{ color: "var(--red)" }}>
                    add-to-app
                  </span>
                )}
              </span>
            );
          })}

          <span className="bv-coin absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-zinc-400">
            <span className="bv-flash absolute inset-0 rounded-full" style={at(1850, { "--dur": "500ms", "--end": 1 })} />
            <span className="bv-red" style={at(1850)}>
              <Icon d={ICON.lock} className="size-4" />
            </span>
          </span>
        </div>

        <span className="bv-label bv-in absolute bottom-6" style={at(1900)}>
          <span className="bv-red" style={at(1900)}>Build refused</span>
        </span>
      </div>
    </Scene>
  );
}

const VERSION = PRODUCT.flutterVersion.split("");
const DIGIT_TIMES = [200, 450, 700, 950];

export function VersionVisual() {
  let digit = 0;

  return (
    <Scene label={`soroq.lock pins Flutter to exactly ${PRODUCT.flutterVersion}`}>
      <div className="bv-fade relative grid h-[300px] w-[460px] place-items-center">
        <div className="flex flex-col items-center">
          <span className="bv-label bv-in mb-3" style={at(0)}>soroq.lock</span>

          <div className="relative flex items-center gap-2">
            {VERSION.map((char, i) =>
              char === "." ? (
                <span key={i} className="w-[14px] text-center text-lg text-zinc-600">.</span>
              ) : (
                <span key={i} className="bv-well grid h-14 w-11 place-items-center rounded-xl font-mono text-2xl tabular-nums text-white">
                  <span className="bv-in" style={at(DIGIT_TIMES[digit++])}>{char}</span>
                </span>
              ),
            )}
            <span
              className="bv-cursor absolute left-0 top-0 h-14 w-11 rounded-xl opacity-0"
              style={{ boxShadow: "0 0 0 1.5px var(--accent), 0 0 calc(18px * var(--glow)) color-mix(in oklab, var(--accent) 50%, transparent)" }}
            />
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="bv-coin bv-glow grid size-8 place-items-center rounded-full text-zinc-400" style={at(1300)}>
              <Icon d={ICON.lock} className="size-4" />
            </span>
            <span className="bv-in" style={at(1300)}>
              <span className="bv-label bv-text-accent" style={at(1300)}>pinned</span>
            </span>
          </div>
        </div>
      </div>
    </Scene>
  );
}
