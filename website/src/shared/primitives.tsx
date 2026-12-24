import { useState } from "react";
import { ClipboardCheck, Copy } from "lucide-react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard
          ?.writeText(value)
          .then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          })
          .catch(() => undefined);
      }}
      className="focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs text-white/62 transition-colors hover:bg-white/[0.12]"
      aria-label={copied ? "Copied" : "Copy to clipboard"}
    >
      {copied ? (
        <ClipboardCheck className="size-3.5 text-success" />
      ) : (
        <Copy className="size-3.5 text-white/60" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function CommandBlock({ code }: { code: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#18181b]">
      <pre className="overflow-x-auto py-4 pl-4 pr-24">
        <code className="block whitespace-pre font-mono text-[0.8rem] leading-6 text-white/90">{code}</code>
      </pre>
      <div className="absolute right-2 top-2 rounded-lg bg-[#18181b]">
        <CopyButton value={code} />
      </div>
    </div>
  );
}
