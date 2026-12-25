import type { AppSearchProps } from "@/types/console/shell/AppSearch";
import { Search } from "lucide-react";

export function AppSearch({
    loading,
    apps,
    failingApps,
    isAdmin,
    search,
    onSearch,
}: AppSearchProps) {
    function inventorySummary() {
        if (loading && !apps.length) return "Loading your apps…";
        if (!apps.length) return "Connect your first Flutter project.";
        if (failingApps)
            return `${failingApps} ${failingApps === 1 ? "app has" : "apps have"} a failing patch. Check device health for details.`;

        return `${apps.length} ${apps.length === 1 ? "app" : "apps"}${isAdmin ? " in this control plane" : ""}. Choose an app to see releases, patches and device health.`;
    }

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Apps</h1>
                <p className="mt-1 text-sm text-muted-foreground">{inventorySummary()}</p>
            </div>
            {apps.length > 6 || search ? (
                <label className="flex h-9 w-full items-center gap-2 rounded-md border border-border bg-card px-3 sm:w-64 focus-within:border-brand">
                    <Search className="size-4 text-muted-foreground" />
                    <span className="sr-only">Search apps</span>
                    <input
                        value={search}
                        onChange={(event) => onSearch(event.target.value)}
                        placeholder="Search apps"
                        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    />
                </label>
            ) : null}
        </div>
    );
}
