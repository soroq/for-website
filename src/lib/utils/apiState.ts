import type { ApiState } from "@/types/console";
import type { UseQueryResult } from "@tanstack/react-query";

export function idleState<T>(): ApiState<T> {
    return { status: "idle", data: null, error: null };
}

export function queryState<T>(query: UseQueryResult<T>): ApiState<T> {
    const result = idleState<T>();
    if (query.isFetching) result.status = "loading";
    else if (query.isError) result.status = "error";
    else if (query.isSuccess) result.status = "ready";

    return {
        ...result,
        data: query.data ?? null,
        error: query.error?.message ?? null,
        receivedAt: query.dataUpdatedAt ? new Date(query.dataUpdatedAt).toISOString() : undefined,
    };
}
