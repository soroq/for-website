import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import "./patch-stack.css";

// Each plate is drawn around its own origin. The guides, contacts and
// traces share this projection, so a signal lands on the same pin at any scale.
const FACE =
  "M-183 -16L-32 -92Q0 -108 32 -92L183 -16C204 -5 204 5 183 16L32 92Q0 108 -32 92L-183 16C-204 5 -204 -5 -183 -16Z";
const FRONT = "M-198.75 0Q-198.75 8 -183 16L-32 92Q0 108 32 92L183 16Q198.75 8 198.75 0";
const PINS = [-182, 182];
const TRACES = [
  "M-163 0l51 -26h24l36 -18",
  "M-151 12l34 -17h33l38 -19",
  "M-133 21l48 -24h41l25 -13",
  "M-114 30l33 -17h31",
  "M-94 40l24 -12h20",
  "M-75 50l26 -13 22 11v23",
  "M-60 58l10 -5 11 6v7",
];

function Materials() {
  return (
    <defs>
      <linearGradient id="graphite" x1="0" y1="0" x2=".88" y2="1">
        <stop stopColor="#686e70" />
        <stop offset=".32" stopColor="#333839" />
        <stop offset=".65" stopColor="#1e2223" />
        <stop offset="1" stopColor="#111415" />
      </linearGradient>
      <linearGradient id="wall">
        <stop stopColor="#252829" />
        <stop offset=".03" stopColor="#45484a" />
        <stop offset=".1" stopColor="#242728" />
        <stop offset=".42" stopColor="#161919" />
        <stop offset=".495" stopColor="#282c2d" />
        <stop offset=".56" stopColor="#080b0c" />
        <stop offset=".93" stopColor="#141819" />
        <stop offset=".98" stopColor="#292d2e" />
        <stop offset="1" stopColor="#101415" />
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="#929899" />
        <stop offset=".3" stopColor="#575b5d" />
        <stop offset=".48" stopColor="#d3d8d7" />
        <stop offset=".61" stopColor="#373c3d" />
        <stop offset=".9" stopColor="#454c4b" />
        <stop offset="1" stopColor="#858c8a" />
      </linearGradient>
      <linearGradient id="glass">
        <stop stopColor="#7effc5" />
        <stop offset=".06" stopColor="#1d9467" />
        <stop offset=".28" stopColor="#114631" />
        <stop offset=".49" stopColor="#5bf8b3" />
        <stop offset=".58" stopColor="#16885a" />
        <stop offset=".9" stopColor="#0e5039" />
        <stop offset="1" stopColor="#67ffba" />
      </linearGradient>
      <radialGradient id="light">
        <stop stopColor="#82ffc2" stopOpacity=".74" />
        <stop offset="1" stopColor="#20e898" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="board">
        <stop stopColor="#0e3024" />
        <stop offset=".76" stopColor="#1d6a50" />
        <stop offset="1" stopColor="#50b78d" />
      </radialGradient>
      <linearGradient id="enamel" x1=".3" y1="0" x2=".6" y2="1">
        <stop stopColor="#fff" />
        <stop offset="1" stopColor="#d2dad9" />
      </linearGradient>
      <pattern id="lattice" patternUnits="userSpaceOnUse" width="44" height="22">
        <path d="M0 0L44 22M0 22L44 0" stroke="#9dffd3" strokeOpacity=".24" strokeWidth=".65" />
        <circle cx="22" cy="11" r="1.1" fill="#c5ffde" opacity=".48" />
      </pattern>
      <pattern id="perforation" patternUnits="userSpaceOnUse" width="4" height="4">
        <circle cx="1" cy="1" r=".58" fill="#ffffff" opacity=".2" />
      </pattern>
      <filter id="bloom" x="-50%" width="200%" y="-80%" height="260%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <path id="plate" d={FACE} />
      <path id="bevel" d={FRONT} fill="none" />
      <path id="side" d={FRONT + "v32q0 8 -15.75 16L32 124Q0 140 -32 124L-183 48Q-198.75 40 -198.75 32Z"} />
      <g id="bit">
        <path d="M0 -14L14 -7V8L0 15L-14 8V-7Z" fill="#171d1b" stroke="#83918a" strokeWidth=".8" />
        <path d="M0 -14L14 -7L0 0L-14 -7Z" fill="#49514e" />
        <path d="M0 0L-14 -7V8L0 15Z" fill="#282f2d" />
        <path d="M-14 -7L0 0L14 -7M0 0V15" fill="none" stroke="#bfcac5" strokeWidth=".7" />
      </g>
    </defs>
  );
}

function Case({ top = false }: { top?: boolean }) {
  return (
    <>
      <use href="#side" fill="url(#wall)" stroke="#5d6663" strokeWidth=".65" />
      <use href="#bevel" y="28" stroke="#090b0b" strokeWidth="1.4" />
      <use href="#bevel" y="29.5" stroke="#858988" strokeOpacity=".35" />
      <use href="#bevel" y="32" stroke={top ? "#6ff9b7" : "#919d98"} opacity={top ? 0.75 : 0.35} />
      <use href="#plate" fill="url(#graphite)" stroke="url(#edge)" strokeWidth="1.3" />
      <use href="#plate" fill="url(#perforation)" opacity=".55" />
      <use href="#plate" transform="scale(.95)" stroke="#edeff0" opacity=".18" fill="none" />
      <g transform="translate(-160 42) skewY(26.7)">
        <rect width="45" height="7" rx="3.5" fill="#090b0b" stroke="#555b58" />
        <rect x="3" y="2" width={top ? 24 : 39} height="3" rx="1.5" fill="#88ffbf" className="indicator" />
      </g>
      <g transform="translate(96 67) skewY(-26.7)">
        {Array.from({ length: 11 }, (_, i) => (
          <rect
            key={i}
            x={i * 6}
            width="2.8"
            height="13"
            rx="1.4"
            fill="#030504"
            stroke="#414544"
            strokeWidth=".5"
          />
        ))}
      </g>
    </>
  );
}

function Circuit() {
  return (
    <g transform="translate(0 281)">
      <ellipse rx="246" ry="122" cy="12" fill="url(#light)" className="pool" />
      <use
        href="#side"
        transform="translate(0 9) scale(1 .94)"
        fill="url(#glass)"
        stroke="#77ffbd"
        strokeWidth="1"
      />
      <use href="#plate" y="27" fill="none" stroke="#48ffac" strokeWidth="4" filter="url(#bloom)" />
      <use href="#plate" fill="url(#board)" stroke="#c1ffe1" strokeWidth="1.6" />
      <use href="#plate" fill="url(#perforation)" />
      <use href="#plate" transform="scale(.93)" fill="none" stroke="#7bffc3" strokeWidth="1" />
      {PINS.map((pin) => (
        <g key={pin} transform={pin > 0 ? "scale(-1 1)" : undefined} fill="none" stroke="#8bffc3">
          {TRACES.map((d) => (
            <path key={d} d={d} opacity=".68" strokeWidth="1.1" />
          ))}
          <path className="trace" d={TRACES[2]} pathLength="100" stroke="#effff8" strokeWidth="2" />
          <path d="M-164 0l51 26m-35 -25l67 34" opacity=".36" />
          {[-163, -117, -85, -70].map((cx, i) => (
            <ellipse key={cx} cx={cx} cy={[0, -5, -3, 28][i]} rx="3" ry="1.6" fill="#e2fff3" />
          ))}
        </g>
      ))}
      <g transform="translate(0 25) scale(.19)">
        {[90, 45, 0].map((y) => (
          <use key={y} y={y} href="#plate" fill="#134535" stroke="#b5ffdc" strokeWidth="9" />
        ))}
      </g>
    </g>
  );
}

function Guides({ y, length }: { y: number; length: number }) {
  return PINS.map((x) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path d={`M0 0v${length}`} stroke="#abffdc" strokeDasharray="3 5" opacity=".6" />
      <path
        className="packet"
        d={`M0 0v${length}`}
        stroke="#caffdf"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="100"
      />
      <ellipse cy={length} rx="5" ry="2.5" fill="#bfffd7" className="indicator" />
    </g>
  ));
}

export function PatchStack() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <div className="stack" ref={ref} data-paused={paused || !visible}>
      <svg
        viewBox="0 0 640 580"
        role="img"
        aria-label="A patch travels through three layers of a Flutter release."
      >
        <Materials />
        <g className="registration" stroke="currentColor" fill="none">
          <path d="M92 101h14m-7 -7v14M539 218h14m-7 -7v14M88 379h14m-7 -7v14" />
          <path d="M319 0v569M80 257l473 238M562 257L88 495" opacity=".2" strokeDasharray="2 7" />
        </g>
        <g className="bits">
          <use href="#bit" x="63" y="237" />
          <use href="#bit" x="535" y="84" transform="translate(-107 -17) scale(1.2)" />
          <use href="#bit" x="565" y="337" transform="translate(113 67) scale(.8)" />
        </g>
        <g transform="translate(320 0)">
          <g transform="translate(0 414)">
            <Case />
            <use href="#plate" fill="url(#lattice)" transform="scale(.92)" />
            <ellipse rx="187" ry="93" cy="-16" fill="url(#light)" opacity=".38" />
            <g transform="translate(0 23) scale(1 .5)" fill="none" stroke="#b5d2c5" strokeWidth="2">
              <circle r="23" />
              <circle r="39" strokeDasharray="8 4" strokeWidth="7" />
              <circle className="received" r="32" stroke="#78ffc1" />
            </g>
          </g>
          <g className="lower-signals">
            <Guides y={320} length={106} />
          </g>
          <g className="circuit">
            <Circuit />
          </g>
          <Guides y={168} length={125} />
          <g className="flutter">
            <g transform="translate(0 125)">
              <ellipse rx="182" ry="81" cy="60" fill="url(#light)" opacity=".72" />
              <Case top />
              <g transform="translate(9 -2)" fill="url(#enamel)">
                <path d="M-91 5L1 -58H57L-63 24Z" />
                <path d="M-53 31L1 -5H58L4 31L52 64H-4Z" />
                <path d="M-24 12L4 31L-24 50L-53 31Z" fill="#ccd5d4" />
              </g>
            </g>
          </g>
        </g>
      </svg>
      <button
        type="button"
        className="motion-control"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play patch animation" : "Pause patch animation"}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
