import { type PatchDeliveryRow } from "@/types/console/analytics";

export type PatchDetailsProps = {
    row: PatchDeliveryRow;
    onClose: () => void;
    onOpenRollback: (patchId: string) => void;
};
