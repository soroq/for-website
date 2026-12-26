"use client";

import { CopyButton } from "@/components/shared/commands/CopyButton";
import { SETUP } from "@/constants/landing/setup";
import { ArrowUpRight, Terminal } from "lucide-react";
import { useState } from "react";

export function DevSequence() {
    const [index, setIndex] = useState(0);
    const [target, setTarget] = useState(0);
    const step = SETUP[index];
    const code = step.targets ? step.targets[target].code : step.code;

    return (
        <div className="setup-panel">
            <div
                className="step-list"
                role="group"
                aria-label="Setup steps"
            >
                {SETUP.map(({ title }, i) => (
                    <button
                        key={title}
                        type="button"
                        aria-pressed={index === i}
                        onClick={() => setIndex(i)}
                    >
                        {i + 1}. {title}
                    </button>
                ))}
            </div>
            <div
                key={step.title}
                className="setup-detail"
            >
                <p>{step.body}</p>
                <div className="setup-command">
                    <div>
                        {step.targets ? (
                            <select
                                aria-label="Build target"
                                value={target}
                                onChange={(event) => setTarget(Number(event.target.value))}
                            >
                                {step.targets.map(({ label }, i) => (
                                    <option
                                        key={label}
                                        value={i}
                                    >
                                        {label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <span>
                                <Terminal size={16} /> Terminal
                            </span>
                        )}
                        <CopyButton
                            key={code}
                            value={code}
                        />
                    </div>
                    <pre>
                        <code>{code}</code>
                    </pre>
                </div>
                <a
                    className="inline-link"
                    href={step.link}
                >
                    {step.label}
                    <ArrowUpRight size={15} />
                </a>
            </div>
        </div>
    );
}
