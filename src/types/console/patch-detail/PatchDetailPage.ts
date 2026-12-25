import { type ApiState, type JsonRecord } from "@/types/console";
import { type PatchRow } from "@/types/console/patches";

export type PatchDetailPageProps = {
    patchId: string;
    row: PatchRow | null;
    health: ApiState<JsonRecord>;
    onRollback: () => void;
    onOpenDeviceHealth: () => void;
};
