import { buildVersionRows, versionOfRelease } from "@/components/console/helpers/versions";
import { buildPatchRows } from "@/components/console/patches/helpers/buildPatchRows";
import { digestApp } from "@/components/console/shell/helpers/digestApp";
import { type ConsoleRoute } from "@/types/console/route";
import { type AppHealth, type AppSummary } from "@/types/console/shell";
import { type VersionRow } from "@/types/console/versions";
import type { ConsoleData } from "@/types/hooks/console/useConsoleData";
import { useMemo } from "react";

export function useAppSelection(data: ConsoleData, route: ConsoleRoute) {
    const summaries: AppSummary[] = useMemo(
        () =>
            data.apps.map((app) => {
                const view = data.views[app.id];
                const state = data.analytics[app.id];
                const settled = state && state.status !== "loading" && state.status !== "idle";
                const phonesThisWeek = view?.installs?.some((group) => group.active7d > 0) ?? false;

                return {
                    id: app.id,
                    name: app.name,
                    owner: app.owner,
                    platforms: [...(data.platformsByApp.get(app.id) ?? [])]
                        .filter((p) => p !== "other")
                        .sort(),
                    analytics: state,
                    view,
                    inactive: Boolean(
                        settled &&
                        view &&
                        !view.unavailable &&
                        !phonesThisWeek &&
                        view.totals.patches === 0,
                    ),
                };
            }),
        [data.apps, data.views, data.analytics, data.platformsByApp],
    );

    const digests = useMemo(
        () => new Map(summaries.map((app) => [app.id, digestApp(app)])),
        [summaries],
    );

    const healthById: Record<string, AppHealth> = useMemo(
        () => Object.fromEntries(Array.from(digests, ([id, digest]) => [id, digest.health])),
        [digests],
    );

    const app = summaries.find((s) => s.id === route.appId) ?? null;
    const view = route.appId ? data.views[route.appId] : undefined;
    const digest = digests.get(route.appId) ?? digestApp({});

    const versions: VersionRow[] = useMemo(
        () =>
            buildVersionRows({
                releases: data.appReleases,
                patches: data.appPatches,
                installs: view?.installs ?? null,
                delivery: view?.rows ?? [],
            }),
        [data.appReleases, data.appPatches, view],
    );

    const patchRows = useMemo(
        () => buildPatchRows(data.appPatches, data.appReleases, view?.rows ?? []),
        [data.appPatches, data.appReleases, view],
    );

    const openVersion = route.releaseId ? versionOfRelease(versions, route.releaseId) : null;

    const openPatchRow = route.patchId
        ? (patchRows.find((r) => r.patch.id === route.patchId) ?? null)
        : null;

    return {
        summaries,
        healthById,
        digests,
        app,
        view,
        digest,
        versions,
        patchRows,
        openVersion,
        openPatchRow,
    };
}
