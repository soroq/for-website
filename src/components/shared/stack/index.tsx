"use client";

import { StackPrint } from "@/components/shared/stack/print";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

export function PatchStack() {
    const [paused, setPaused] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const visible = useInView(ref);

    return (
        <div
            ref={ref}
            className="stack"
            data-paused={paused || !visible}
        >
            <StackPrint />
            <svg
                viewBox="0 0 1254 1254"
                aria-hidden="true"
            >
                {[318, 934].map((x) => (
                    <g key={x}>
                        <circle
                            cx={x}
                            cy="379"
                            r="10"
                            className="packet"
                        />
                        <circle
                            cx={x}
                            cy="642"
                            r="10"
                            className="packet next"
                        />
                    </g>
                ))}
                <g className="processor">
                    <path d="M558 570L625 538 693 570 625 603Z" />
                    <path d="M557 596L576 586 625 606 675 586 694 596 626 631Z" />
                    <path d="M557 622L576 612 625 633 675 612 694 622 626 658Z" />
                </g>
                <ellipse
                    cx="626"
                    cy="844"
                    rx="34"
                    ry="18"
                    className="received"
                />
                <ellipse
                    cx="626"
                    cy="844"
                    rx="35"
                    ry="19"
                    className="echo"
                />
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
