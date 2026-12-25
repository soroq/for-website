import { Button } from "@/components/ui/button";
import { type ApiState, type JsonRecord } from "@/types/console";
import type { ConsoleTopBarProps } from "@/types/console/shell/ConsoleTopBar";
import { ChevronRight, RefreshCcw } from "lucide-react";

export function ConsoleTopBar({
    crumbs,
    apiState,
    statusText,
    statusStale,
    canRefresh,
    refreshing,
    onRefresh,
}: ConsoleTopBarProps) {
    const live = apiState === "ready";
    const status = connectionStatus(apiState);

    return (
        <header className="operator-topbar sticky top-0 z-20 flex min-w-0 items-center gap-3 border-b border-border px-4 py-2.5 sm:px-6">
            <nav
                aria-label="Breadcrumb"
                className="flex min-w-0 flex-1 items-center gap-1.5 text-sm"
            >
                {crumbs.map((crumb, index) => {
                    const last = index === crumbs.length - 1;

                    return (
                        <span
                            key={`${crumb.label}-${index}`}
                            className="flex min-w-0 items-center gap-1.5"
                        >
                            {index > 0 ? (
                                <ChevronRight
                                    className="size-3.5 shrink-0 text-muted-foreground"
                                    aria-hidden="true"
                                />
                            ) : null}
                            {crumb.onClick && !last ? (
                                <button
                                    type="button"
                                    onClick={crumb.onClick}
                                    className="focus-ring truncate rounded text-muted-foreground hover:text-foreground"
                                >
                                    {crumb.label}
                                </button>
                            ) : (
                                <span
                                    className={`truncate ${last ? "font-medium text-foreground" : "text-muted-foreground"} ${crumb.mono ? "font-mono text-xs" : ""}`}
                                >
                                    {crumb.label}
                                </span>
                            )}
                        </span>
                    );
                })}
            </nav>
            {statusText ? (
                <span
                    role="status"
                    aria-live="polite"
                    className={`hidden text-xs md:inline ${statusStale ? "text-foreground" : "text-muted-foreground"}`}
                >
                    {statusText}
                </span>
            ) : null}
            <span
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-secondary-foreground"
                title={
                    live
                        ? "The control plane answered its health check"
                        : "Control plane health not confirmed"
                }
            >
                <span className={`size-1.5 rounded-full ${status.dot}`} />
                {status.label}
            </span>
            <Button
                type="button"
                variant="outline"
                className="h-8 shrink-0 border-border bg-card px-2.5 text-foreground hover:bg-secondary"
                disabled={!canRefresh || refreshing}
                onClick={onRefresh}
                aria-label="Refresh"
            >
                <RefreshCcw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">Refresh</span>
            </Button>
        </header>
    );
}

function connectionStatus(state: ApiState<JsonRecord>["status"]) {
    if (state === "ready") return { dot: "bg-[var(--status-dot)]", label: "Live" };
    if (state === "error") return { dot: "bg-[#c0392b]", label: "Unreachable" };

    return { dot: "bg-[#b8b8be]", label: "Checking" };
}
