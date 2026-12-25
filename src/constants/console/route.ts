import { type OperatorTab } from "@/types/console";
import { type ConsoleRoute } from "@/types/console/route";

export const CONSOLE_TABS: readonly OperatorTab[] = [
    "overview",
    "analytics",
    "releases",
    "patches",
    "health",
    "rollback",
    "ownership",
    "developer",
    "billing",
    "trust",
] as const;

export const HOME_ROUTE: ConsoleRoute = { tab: "overview", appId: "", releaseId: "", patchId: "" };

export const OWNED = ["app_id", "tab", "release_id", "patch", "patch_id", "runtime_id", "channel"];
