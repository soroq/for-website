import { CONSOLE_TABS, OWNED } from "@/constants/console/route";
import { type OperatorTab } from "@/types/console";
import { type ConsoleRoute } from "@/types/console/route";

export function parseRoute(search: string): ConsoleRoute {
    const params = new URLSearchParams(search);
    const tab = params.get("tab") ?? "";

    return {
        tab: (CONSOLE_TABS as readonly string[]).includes(tab) ? (tab as OperatorTab) : "overview",
        appId: (params.get("app_id") ?? "").trim(),
        releaseId: (params.get("release_id") ?? "").trim(),
        patchId: (params.get("patch") ?? params.get("patch_id") ?? "").trim(),
    };
}

export function routeToSearch(route: ConsoleRoute, current = ""): string {
    const params = new URLSearchParams(current);
    for (const key of OWNED) params.delete(key);
    if (route.appId) params.set("app_id", route.appId);
    if (route.tab !== "overview") params.set("tab", route.tab);
    if (route.releaseId) params.set("release_id", route.releaseId);
    if (route.patchId) params.set("patch", route.patchId);
    const query = params.toString();

    return query ? `?${query}` : "";
}

export function sameRoute(a: ConsoleRoute, b: ConsoleRoute): boolean {
    return (
        a.tab === b.tab &&
        a.appId === b.appId &&
        a.releaseId === b.releaseId &&
        a.patchId === b.patchId
    );
}
