import { type PatchDeliveryRow } from "@/types/console/analytics";
import type { Dispatch, SetStateAction } from "react";

export type DeliveryTableProps = {
    orderedFiltered: PatchDeliveryRow[];
    selectedPatchId: string;
    setSelectedPatchId: Dispatch<SetStateAction<string>>;
};
