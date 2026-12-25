import { AlertCircle, FileCode2, Loader2 } from "lucide-react";
import type { ComponentType } from "react";

import type { ApiState, JsonRecord } from "../types";

export function OperatorSummaryTile({
  icon: Icon,
  label,
  value,
  helper,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="operator-summary-tile p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.64rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </p>
        <span className="grid size-7 place-items-center border border-border bg-muted">
          <Icon className="size-3.5 text-foreground" />
        </span>
      </div>
      <p className="mt-2 break-words text-lg font-semibold tracking-[-0.01em]">
        {value}
      </p>
      <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{helper}</p>
    </div>
  );
}

export function ConsoleMiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-md border border-white/[0.08] bg-muted px-3 py-2.5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 truncate text-sm font-semibold text-foreground" title={value}>{value}</p>
    </div>
  );
}

export function ConsoleEmpty({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
    </div>
  );
}

export function OperatorMetric({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 break-words text-xl font-semibold tabular-nums text-foreground">{value}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{helper}</p>
    </div>
  );
}

export function ApiStatusPill({
  state,
  readyLabel,
  idleLabel,
  className = "",
}: {
  state: ApiState<unknown>["status"];
  readyLabel: string;
  idleLabel: string;
  className?: string;
}) {
  const content = {
    idle: {
      label: idleLabel,
      className: "border-border bg-card text-muted-foreground",
    },
    loading: {
      label: "checking",
      className: "border-border bg-secondary text-foreground",
    },
    ready: {
      label: readyLabel,
      className: "border-brand bg-brand text-primary-foreground",
    },
    error: {
      label: "needs attention",
      className: "border-white/20 bg-secondary text-foreground",
    },
  }[state];

  return (
    <span
      className={`inline-flex h-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] ${content.className} ${className}`}
    >
      {state === "loading" ? (
        <Loader2 className="size-3 animate-spin" />
      ) : state === "error" ? (
        <AlertCircle className="size-3" />
      ) : (
        <span className="size-2 rounded-full bg-current" aria-hidden="true" />
      )}
      {content.label}
    </span>
  );
}

export function StateNotice({
  tone,
  message,
}: {
  tone: "error" | "warning";
  message: string;
}) {
  const toneClass =
    tone === "error"
      ? "border-[#c0392b]/30 bg-destructive/10 text-destructive"
      : "border-warning/30 bg-warning/10 text-warning-foreground";

  return (
    <div className={`rounded-md border px-3 py-2 text-sm leading-5 ${toneClass}`}>
      <div className="flex min-w-0 gap-2.5">
        <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
        <p className="min-w-0 break-words">{message}</p>
      </div>
    </div>
  );
}

export function JsonPreview({ data, empty }: { data: JsonRecord | null; empty: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card text-foreground">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
        <span className="text-xs text-muted-foreground">Server response</span>
        <FileCode2 className="size-4 text-muted-foreground" />
      </div>
      <pre className="max-h-72 overflow-auto p-4 text-xs leading-5 text-secondary-foreground">
        {data ? JSON.stringify(data, null, 2) : empty}
      </pre>
    </div>
  );
}
