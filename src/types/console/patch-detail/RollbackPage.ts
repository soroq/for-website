import { type ApiState, type JsonRecord } from "@/types/console";
import { type PatchRow } from "@/types/console/patches";

export type RollbackPageProps = {
    appId: string;
    appName: string;
    patchId: string;
    rows: PatchRow[];
    health: ApiState<JsonRecord>;
    healthFor: string;
    rollbackState: ApiState<JsonRecord>;
    signedIn: boolean;
    onChoose: (patchId: string) => void;
    onRollback: (patchId: string) => Promise<boolean>;
};
