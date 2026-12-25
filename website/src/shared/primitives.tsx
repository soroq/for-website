import { useEffect, useState } from "react";
import { ClipboardCheck, Copy } from "lucide-react";

export function CopyButton({ value }: { value: string }) {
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
      setFeedback("Select code to copy");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs text-white/75 transition-colors hover:bg-white/[0.12]"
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
    <div className="flex flex-col-reverse items-end gap-2 rounded-xl border border-border bg-[#070909] p-2 sm:flex-row sm:items-start">
      <pre className="w-full min-w-0 p-2 sm:flex-1">
        <code className="block whitespace-pre-wrap font-mono text-[0.8rem] leading-6 text-white/90 [overflow-wrap:anywhere]">
          {code}
        </code>
      </pre>
      <CopyButton key={code} value={code} />
    </div>
  );
}
