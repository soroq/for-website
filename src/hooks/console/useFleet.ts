import { buildAnalyticsView } from "@/components/console/helpers/analytics";
import { FLEET_LIMIT } from "@/constants/hooks/console/useConsoleData";
import { queryState } from "@/lib/utils/apiState";
import type { ApiState, JsonRecord } from "@/types/console";
import type { AnalyticsView } from "@/types/console/analytics";
import type { App } from "@/types/console/model";
import type { OperatorAuth } from "@/types/hooks/console/useOperatorAuth";
import { type UseQueryResult, useQueries, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";

export function useFleet(auth: OperatorAuth, apps: App[], appId: string) {
    const client = useQueryClient();

    const ids = useMemo(() => {
        const active = new Set(apps.slice(0, FLEET_LIMIT).map((app) => app.id));
        if (appId) active.add(appId);

        return Array.from(active);
    }, [apps, appId]);

    const scope = ["console", auth.email, "analytics"];

    const combineFleet = useCallback(
        (results: UseQueryResult<JsonRecord>[]) => {
            const analytics: Record<string, ApiState<JsonRecord>> = {};
            const views: Record<string, AnalyticsView> = {};
            results.forEach((result, i) => {
                const state = queryState(result);
                analytics[ids[i]] = state;
                if (state.status !== "idle") views[ids[i]] = buildAnalyticsView(state);
            });

            return { analytics, views };
        },
        [ids],
    );

    const fleet = useQueries({
        queries: ids.map((id) => ({
            queryKey: [...scope, id],
            enabled: auth.signedIn,
            gcTime: 0,
            queryFn: ({ signal }: { signal: AbortSignal }) => auth.api.analytics(id, signal),
        })),
        combine: combineFleet,
    });

    return {
        ...fleet,
        loadAnalytics: (id: string) => client.invalidateQueries({ queryKey: [...scope, id] }),
    };
}
