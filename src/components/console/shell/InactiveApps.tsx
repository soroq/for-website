import type { InactiveAppsProps } from "@/types/console/shell/InactiveApps";
import { ChevronRight } from "lucide-react";

export function InactiveApps({
    showInactive,
    setShowInactive,
    inactive,
    onSelectApp,
}: InactiveAppsProps) {
    return (
        <section>
            <button
                type="button"
                aria-expanded={showInactive}
                onClick={() => setShowInactive((open) => !open)}
                className="focus-ring flex items-center gap-1.5 rounded text-sm text-muted-foreground hover:text-foreground"
            >
                <ChevronRight
                    className={`size-4 transition ${showInactive ? "rotate-90" : ""}`}
                    aria-hidden="true"
                />
                {inactive.length} inactive {inactive.length === 1 ? "app" : "apps"}
                <span className="text-muted-foreground">· no phones this week and no patches</span>
            </button>
            {showInactive ? (
                <ul className="mt-2 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
                    {inactive.map((app) => (
                        <li key={app.id}>
                            <button
                                type="button"
                                onClick={() => onSelectApp(app.id)}
                                className="focus-ring flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-muted"
                            >
                                <span className="min-w-0 flex-1 truncate">{app.name}</span>
                                {app.name !== app.id ? (
                                    <span className="hidden truncate font-mono text-xs text-muted-foreground sm:block">
                                        {app.id}
                                    </span>
                                ) : null}
                                <ChevronRight
                                    className="size-4 shrink-0 text-muted-foreground"
                                    aria-hidden="true"
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}
        </section>
    );
}
