import { AndroidLogo } from "@/components/shared/platforms/AndroidLogo";
import { AppleLogo } from "@/components/shared/platforms/AppleLogo";
import type { RolloutControlsProps } from "@/types/landing/demo/RolloutControls";
import { CodeXml } from "lucide-react";
import { type CSSProperties } from "react";

export function RolloutControls({
    ios,
    pending,
    applied,
    setIos,
    percent,
    setPercent,
}: RolloutControlsProps) {
    return (
        <div className="sim-settings">
            <div className="sim-toolbar">
                <span>
                    <CodeXml size={18} /> lib/cart.dart
                </span>
                <div
                    className="segments"
                    role="group"
                    aria-label="Demo platform"
                >
                    <button
                        aria-pressed={!ios}
                        disabled={pending || applied}
                        onClick={() => setIos(false)}
                    >
                        <AndroidLogo className="size-4" />
                        Android
                    </button>
                    <button
                        aria-pressed={ios}
                        disabled={pending || applied}
                        onClick={() => setIos(true)}
                    >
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
                <div
                    className="devices"
                    aria-hidden="true"
                >
                    {Array.from({ length: 100 }, (_, i) => (
                        <i
                            key={i}
                            data-selected={(i * 37) % 100 < percent}
                        />
                    ))}
                </div>
                <p>{percent} of 100 sample devices selected.</p>
            </div>
        </div>
    );
}
