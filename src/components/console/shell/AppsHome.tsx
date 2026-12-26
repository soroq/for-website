import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { siteLinks } from "@/lib/config/links";
import { type AppSummary } from "@/types/console/shell";
import type { AppsHomeProps } from "@/types/console/shell/AppsHome";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { AppGrid } from "./AppGrid";
import { AppSearch } from "./AppSearch";
import { InactiveApps } from "./InactiveApps";

export function AppsHome({
    apps,
    digests,
    loading,
    search,
    onSearch,
    onSelectApp,
    isAdmin,
}: AppsHomeProps) {
    const query = search.trim().toLowerCase();
    const [showInactive, setShowInactive] = useState(false);

    const matches = (app: AppSummary) =>
        !query || `${app.id} ${app.name}`.toLowerCase().includes(query);

    const inactive = query ? [] : apps.filter((app) => app.inactive);

    const shown = apps
        .filter((app) => matches(app) && (query || !app.inactive))
        .sort(
            (a, b) =>
                Number(digests.get(b.id)?.health === "failing") -
                Number(digests.get(a.id)?.health === "failing"),
        );

    const failingApps = apps.filter((app) => digests.get(app.id)?.health === "failing").length;

    function renderApps() {
        if (loading && !apps.length)
            return (
                <div className="grid gap-3 md:grid-cols-2">
                    {[0, 1].map((i) => (
                        <div
                            key={i}
                            className="h-[196px] animate-pulse rounded-lg border border-border bg-card"
                        />
                    ))}
                </div>
            );
        if (!apps.length)
            return (
                <section className="workspace-start">
                    <h2>Set up your app</h2>
                    <p>
                        Once you’ve installed the Soroq CLI, run these commands from your Flutter
                        project folder.
                    </p>
                    <CommandBlock code={"soroq init\nsoroq doctor"} />
                    <p>Follow the guide to sign in and register your first release.</p>
                    <a
                        className="ink-button focus-ring"
                        href={siteLinks.guide("getting-started")}
                    >
                        Open setup guide <ArrowRight size={17} />
                    </a>
                </section>
            );
        if (query && !shown.length)
            return (
                <div className="flex flex-wrap items-center gap-3 border-y border-border py-6 text-sm">
                    <span
                        role="status"
                        className="text-muted-foreground"
                    >
                        No apps match this search.
                    </span>
                    <button
                        className="focus-ring font-medium text-brand"
                        type="button"
                        onClick={() => onSearch("")}
                    >
                        Clear search
                    </button>
                </div>
            );
        if (shown.length)
            return (
                <AppGrid
                    shown={shown}
                    digests={digests}
                    onSelectApp={onSelectApp}
                />
            );

        return null;
    }

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
            <AppSearch
                loading={loading}
                apps={apps}
                failingApps={failingApps}
                isAdmin={isAdmin}
                search={search}
                onSearch={onSearch}
            />

            {renderApps()}

            {inactive.length ? (
                <InactiveApps
                    showInactive={showInactive}
                    setShowInactive={setShowInactive}
                    inactive={inactive}
                    onSelectApp={onSelectApp}
                />
            ) : null}
        </div>
    );
}
