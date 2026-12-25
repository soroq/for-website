import { type OperatorTab } from "@/types/console";

export type ConsoleRoute = {
    tab: OperatorTab;
    appId: string;
    /** Open release (within the releases section). */
    releaseId: string;
    /** Open patch (patch details, or the rollback target). */
    patchId: string;
};
