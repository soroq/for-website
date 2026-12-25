import type { AppChoicesProps } from "@/types/console/analytics/AppChoices";

export function AppChoices({ apps, onSelectApp }: AppChoicesProps) {
    return (
        <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-base font-semibold">Choose an app to see its update health</p>
            <p className="mt-1 text-sm text-muted-foreground">
                Pick one from the list above, or start with one of these.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
                {apps.slice(0, 8).map((app) => (
                    <button
                        key={app.id}
                        type="button"
                        onClick={() => onSelectApp(app.id)}
                        className="focus-ring rounded-md border border-border px-3 py-1.5 text-sm hover:border-input"
                    >
                        {app.name || app.id}
                    </button>
                ))}
            </div>
        </div>
    );
}
