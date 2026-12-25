import { type PatchDeliveryRow } from "@/types/console/analytics";

export type DeliveryPulseProps = {
    rows: PatchDeliveryRow[];
    size?: "sm" | "md";
};
