import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";

export type DeliverySummaryProps = {
    delivery: PatchDeliveryRow | null;
    identity: { label: string; value: string }[];
    h: Health | null;
    loading: boolean;
    patchId: string;
    onOpenDeviceHealth: () => void;
    onRollback: () => void;
};
