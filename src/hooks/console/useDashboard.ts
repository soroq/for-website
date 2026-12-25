import { isProductLayerTab } from "@/components/console/workspace/helpers/isProductLayerTab";
import { SECTION_LABELS } from "@/constants/console";
import { HOME_ROUTE } from "@/constants/console/route";
import { useConsoleData } from "@/hooks/console/useConsoleData";
import { useConsoleRoute } from "@/hooks/console/useConsoleRoute";
import { useOperatorAuth } from "@/hooks/console/useOperatorAuth";
import { type ConsoleRoute } from "@/types/console/route";
import { type Crumb } from "@/types/console/shell";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppSelection } from "./useAppSelection";

export function useDashboard() {
    useEffect(() => {
        if (window.location.hostname === "127.0.0.1") {
            const url = new URL(window.location.href);
            url.hostname = "localhost";

            const choice = document.documentElement.dataset.themeChoice;
            if (choice) url.searchParams.set("theme", choice);
            window.location.replace(url.toString());
        }
    }, []);

    const auth = useOperatorAuth();
    const { route, navigate } = useConsoleRoute();
    const data = useConsoleData(auth, route);
    const [appSearch, setAppSearch] = useState("");

    const selection = useAppSelection(data, route);
    const { app, openVersion, openPatchRow } = selection;

    const go = useCallback(
        (next: Partial<ConsoleRoute>) => navigate({ ...HOME_ROUTE, appId: route.appId, ...next }),
        [navigate, route.appId],
    );

    const openApp = useCallback((appId: string) => navigate({ ...HOME_ROUTE, appId }), [navigate]);
    const openPatch = (patchId: string) => go({ tab: "health", patchId });
    const openRollback = (patchId: string) => go({ tab: "rollback", patchId });

    const isWorkspace = isProductLayerTab(route.tab);

    const crumbs = useMemo(() => {
        const crumbs: Crumb[] = isWorkspace
            ? [{ label: "Workspace" }, { label: SECTION_LABELS[route.tab] }]
            : [
                  { label: "Apps", onClick: () => navigate(HOME_ROUTE) },
                  ...(app ? [{ label: app.name, onClick: () => openApp(app.id) }] : []),
                  ...(app && route.tab !== "overview"
                      ? [
                            {
                                label: SECTION_LABELS[route.tab],
                                onClick:
                                    route.releaseId || route.patchId
                                        ? () => go({ tab: route.tab })
                                        : undefined,
                            },
                        ]
                      : []),
                  ...(app && openVersion ? [{ label: openVersion.version }] : []),
                  ...(app && route.tab === "health" && openPatchRow
                      ? [{ label: `#${openPatchRow.patch.number}` }]
                      : []),
              ];

        return crumbs;
    }, [app, go, isWorkspace, navigate, openApp, openPatchRow, openVersion, route]);

    useEffect(() => {
        const parts = [
            route.tab !== "overview" || isWorkspace ? SECTION_LABELS[route.tab] : "",
            !isWorkspace && app ? app.name : "",
            "Soroq Console",
        ].filter(Boolean);

        document.title = parts.join(" · ");
    }, [route.tab, app, isWorkspace]);

    const appsLoaded = data.appsState.status === "ready" || Boolean(data.appsState.data);
    const missingApp = Boolean(route.appId && appsLoaded && !app);
    const inventoryError = data.appsState.error || data.releasesState.error || "";

    return {
        auth,
        route,
        navigate,
        data,
        appSearch,
        setAppSearch,
        ...selection,
        go,
        openApp,
        openPatch,
        openRollback,
        isWorkspace,
        crumbs,
        appsLoaded,
        missingApp,
        inventoryError,
    };
}
