import { type JsonRecord } from "@/types/console";
import { type PatchDeliveryRow } from "@/types/console/analytics";

export type PatchHealthPanelProps = {
    patchId: string;
    delivery: PatchDeliveryRow | null;
    identity: Array<{ label: string; value: string }>;
    loading: boolean;
    error: string;
    raw: JsonRecord | null;
    onRollback: () => void;
    onOpenDeviceHealth: () => void;
};
