import { idleState, queryState } from "@/lib/utils/apiState";
import type { JsonRecord } from "@/types/console";
import type { ConsoleRoute } from "@/types/console/route";
import type { OperatorAuth } from "@/types/hooks/console/useOperatorAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useRollback(auth: OperatorAuth, route: ConsoleRoute) {
    const client = useQueryClient();
    const scope = ["console", auth.email];
    const patchHealthFor = route.tab === "health" || route.tab === "rollback" ? route.patchId : "";

    const health = useQuery({
        queryKey: [...scope, "patch-health", patchHealthFor],
        gcTime: 0,
        enabled: auth.signedIn && !!patchHealthFor,
        queryFn: ({ signal }) => auth.api.patchHealth(patchHealthFor, signal),
    });

    const action = useMutation({
        mutationKey: [...scope, "rollback", patchHealthFor],
        mutationFn: auth.api.rollback,
        gcTime: 0,
    });

    const rollbackState = idleState<JsonRecord>();
    if (action.isPending) rollbackState.status = "loading";

    if (action.isError) {
        rollbackState.status = "error";
        rollbackState.error = action.error.message;
    }

    async function rollback(patchId: string, appId: string) {
        try {
            await action.mutateAsync(patchId);
        } catch {
            return false;
        }

        for (const [key, id] of [
            ["patches", appId],
            ["patch-health", patchId],
            ["analytics", appId],
        ])
            void client.invalidateQueries({ queryKey: [...scope, key, id] });

        return true;
    }

    return { patchHealth: queryState(health), patchHealthFor, rollbackState, rollback };
}
