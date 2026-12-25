import { type ApiState, type JsonRecord } from "@/types/console";
import { type PatchRow } from "@/types/console/patches";
import type { RollbackGuard } from "@/types/console/rollback";
import type { Dispatch, SetStateAction } from "react";

export type ConfirmationProps = {
    confirmation: string;
    setConfirmation: Dispatch<SetStateAction<string>>;
    patchId: string;
    chosen: PatchRow | null;
    guard: RollbackGuard;
    rollbackState: ApiState<JsonRecord>;
    setDialogOpen: Dispatch<SetStateAction<boolean>>;
};
