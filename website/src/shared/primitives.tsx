import { useEffect, useState } from "react";
import { ClipboardCheck, Copy } from "lucide-react";

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("Copied");
    } catch {
      setFeedback("Copy failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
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

export function CommandBlock({ code }: { code: string }) {
  return (
    <div className="flex flex-col-reverse items-end gap-2 rounded-xl border border-border bg-muted p-2 sm:flex-row sm:items-start">
      <pre className="w-full min-w-0 p-2 sm:flex-1">
        <code className="block whitespace-pre-wrap font-mono text-[0.8rem] leading-6 text-foreground [overflow-wrap:anywhere]">
          {code}
        </code>
      </pre>
      <CopyButton key={code} value={code} />
    </div>
  );
}
