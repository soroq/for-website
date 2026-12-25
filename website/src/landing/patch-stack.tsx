import { Pause, Play } from "lucide-react";
import { useState } from "react";

// The masks follow the front edges of the two upper plates in the original
// 1254-unit illustration. The base, registration marks and terrain stay fixed.
export function PatchStack() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="stack" data-paused={paused}>
      <svg viewBox="0 0 1254 1254" aria-hidden="true">
        <defs>
          <image
            id="print"
            href="/patch-stack.webp"
            width="1254"
            height="1254"
          />
          <clipPath id="upper-plate">
            <path d="M295 10H956V342Q956 360 932 374L671 517Q625 541 578 517L317 374Q295 361 295 342Z" />
          </clipPath>
          <clipPath id="circuit-plate">
            <path d="M295 410H952V604Q952 625 934 634L661 779Q625 796 585 779L317 636Q295 625 295 604Z" />
          </clipPath>
        </defs>
        <use href="#print" />
        <g className="circuit">
          <use href="#print" clipPath="url(#circuit-plate)" />
        </g>
        <g className="flutter">
          <use href="#print" clipPath="url(#upper-plate)" />
        </g>
        {[318, 934].map((x) => (
          <g key={x}>
            <circle className="packet" cx={x} cy="399" r="9" />
            <circle className="packet second" cx={x} cy="655" r="9" />
          </g>
        ))}
        <ellipse className="received" cx="626" cy="844" rx="38" ry="20" />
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
