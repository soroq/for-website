"use client";

import { Checkout } from "@/components/landing/demo/Checkout";
import { TRANSITIONS } from "@/constants/landing/demo";
import { type Phase } from "@/types/landing/demo";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw, Terminal, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { RolloutControls } from "./RolloutControls";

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

    function actionLabel() {
        if (pending) {
            if (phase === "reverting") return "Restoring…";

            return "Applying…";
        }

        if (applied) return "Roll back";

        return "Run patch";
    }

    function renderActionIcon() {
        if (pending) return <span className="loader" />;
        if (applied) return <RotateCcw size={17} />;

        return <Zap size={17} />;
    }

    return (
        <div className="simulator">
            <RolloutControls
                ios={ios}
                pending={pending}
                applied={applied}
                setIos={setIos}
                percent={percent}
                setPercent={setPercent}
            />
            <Checkout
                phase={phase}
                ios={ios}
            />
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
                    {renderActionIcon()}
                    {actionLabel()}
                </button>
                {applied || phase === "restored" || phase === "reverting" ? (
                    <a
                        className="inline-link sim-caption"
                        href="#start"
                    >
                        Try it in your app <ArrowRight size={15} />
                    </a>
                ) : (
                    <span className="sim-caption">In-browser simulation. No account needed.</span>
                )}
            </div>
        </div>
    );
}
