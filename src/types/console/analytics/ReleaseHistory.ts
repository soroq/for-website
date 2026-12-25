import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import type { Dispatch, SetStateAction } from "react";

export type ReleaseHistoryProps = {
    counts: Record<Health, number>;
    releases: { release: string; patches: PatchDeliveryRow[]; failing: boolean; latest: number }[];
    selectedPatchId: string;
    setSelectedPatchId: Dispatch<SetStateAction<string>>;
};
