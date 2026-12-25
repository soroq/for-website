import { type PatchDeliveryRow } from "@/types/console/analytics";

export type RollbackActionProps = {
    rollbackCommand: string;
    onOpenRollback: (patchId: string) => void;
    row: PatchDeliveryRow;
};
