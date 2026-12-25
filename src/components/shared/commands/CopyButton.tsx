"use client";

import { copyText } from "@/lib/utils/clipboard";
import type { CopyButtonProps } from "@/types/shared/commands/CopyButton";
import { ClipboardCheck, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyButton({ value, label }: CopyButtonProps) {
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        if (!feedback) return;
        const timeout = window.setTimeout(() => setFeedback(""), 2600);

        return () => window.clearTimeout(timeout);
    }, [feedback]);

    async function copy() {
        setFeedback(await copyText(value));
    }

    return (
        <button
            type="button"
            onClick={() => void copy()}
            className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs text-secondary-foreground transition-colors hover:bg-secondary"
            aria-label={feedback || label}
            aria-live="polite"
        >
            {feedback === "Copied" ? (
                <ClipboardCheck className="size-3.5 text-success" />
            ) : (
                <Copy className="size-3.5" />
            )}
            {feedback || "Copy"}
        </button>
    );
}
