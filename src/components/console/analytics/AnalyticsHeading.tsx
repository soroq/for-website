import { Button } from "@/components/ui/button";
import type { AnalyticsHeadingProps } from "@/types/console/analytics/AnalyticsHeading";
import { Loader2, RefreshCcw } from "lucide-react";

export function AnalyticsHeading({
    selectedAppId,
    onSelectApp,
    apps,
    onRefresh,
    canLoad,
    loading,
    state,
}: AnalyticsHeadingProps) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    Device health
                </h1>

                <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                    See which patches started successfully and which failed on reporting devices.
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {selectedAppId ? null : (
                    <label className="relative w-full sm:w-auto">
                        <span className="sr-only">App</span>

                        <select
                            value={selectedAppId}
                            onChange={(event) => onSelectApp(event.target.value)}
                            className="focus-ring h-9 w-full min-w-0 appearance-none truncate rounded-md border border-input bg-card pl-3 pr-8 text-sm text-foreground sm:w-auto sm:min-w-[240px] sm:max-w-[340px]"
                        >
                            <option value="">Choose an app…</option>

                            {apps.map((app) => (
                                <option
                                    key={app.id}
                                    value={app.id}
                                >
                                    {app.name && app.name !== app.id
                                        ? `${app.name} (${app.id})`
                                        : app.id}
                                </option>
                            ))}
                        </select>

                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                            ▾
                        </span>
                    </label>
                )}

                <Button
                    type="button"
                    onClick={onRefresh}
                    disabled={!canLoad || loading || !selectedAppId}
                    className="h-9 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                    {loading ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <RefreshCcw className="size-4" />
                    )}
                    Refresh reports
                </Button>

                {state.receivedAt ? (
                    <span className="text-xs text-muted-foreground">
                        Updated{" "}
                        {new Date(state.receivedAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                ) : null}
            </div>
        </div>
    );
}
