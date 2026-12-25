import { parseApps, parsePatches, parseReleases } from "@/components/console/helpers/model";
import { queryState } from "@/lib/utils/apiState";
import type { ConsoleRoute } from "@/types/console/route";
import type { OperatorAuth } from "@/types/hooks/console/useOperatorAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { useFleet } from "./useFleet";
import { useRollback } from "./useRollback";

function useInventory(auth: OperatorAuth, appId: string) {
    const { api, signedIn: enabled, email } = auth;
    const scope = ["console", email];

    const appsQuery = useQuery({
        queryKey: [...scope, "apps"],
        enabled,
        gcTime: 0,
        queryFn: ({ signal }) => api.apps(signal),
    });

    const releasesQuery = useQuery({
        queryKey: [...scope, "releases"],
        enabled,
        gcTime: 0,
        queryFn: ({ signal }) => api.releases(signal),
    });

    const patchesQuery = useQuery({
        queryKey: [...scope, "patches", appId],
        enabled: enabled && !!appId,
        gcTime: 0,
        queryFn: ({ signal }) => api.patches(appId, signal),
    });

    const apps = useMemo(
        () => parseApps(appsQuery.data).sort((a, b) => a.name.localeCompare(b.name)),
        [appsQuery.data],
    );

    const allReleases = useMemo(() => parseReleases(releasesQuery.data), [releasesQuery.data]);

    const appReleases = useMemo(
        () => allReleases.filter((r) => r.appId === appId),
        [allReleases, appId],
    );

    const appPatches = useMemo(
        () => parsePatches(patchesQuery.data).filter((p) => !p.appId || p.appId === appId),
        [patchesQuery.data, appId],
    );

    const platformsByApp = useMemo(() => {
        const map = new Map<string, Set<string>>();

        for (const release of allReleases) {
            const platforms = map.get(release.appId) ?? new Set<string>();
            platforms.add(release.platform);
            map.set(release.appId, platforms);
        }

        return map;
    }, [allReleases]);

    const appsState = queryState(appsQuery);

    return {
        apps,
        appReleases,
        appPatches,
        platformsByApp,
        appsState,
        releasesState: queryState(releasesQuery),
        patchesState: queryState(patchesQuery),
        loading: appsQuery.isFetching || releasesQuery.isFetching || patchesQuery.isFetching,
        receivedAt: appsState.receivedAt,
    };
}

export function useConsoleData(auth: OperatorAuth, route: ConsoleRoute) {
    const { api, signedIn: enabled, email } = auth;
    const queryClient = useQueryClient();
    const scope = ["console", email];
    const inventory = useInventory(auth, route.appId);
    const fleet = useFleet(auth, inventory.apps, route.appId);
    const actions = useRollback(auth, route);

    const health = useQuery({
        queryKey: [...scope, "health"],
        enabled,
        gcTime: 0,
        queryFn: ({ signal }) => api.healthz(signal),
    });

    const product = useQuery({
        queryKey: [...scope, "product"],
        enabled,
        gcTime: 0,
        queryFn: ({ signal }) => api.productReadiness(signal),
    });

    return {
        ...inventory,
        ...fleet,
        ...actions,
        health: queryState(health),
        product: queryState(product),
        refresh: () => {
            void queryClient.invalidateQueries({ queryKey: scope });
        },
    };
}
