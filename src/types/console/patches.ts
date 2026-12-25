import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import { type Patch, type Platform } from "@/types/console/model";

export type PatchRow = {
    patch: Patch;
    version: string;
    platform: Platform;
    platformRaw: string;
    delivery: PatchDeliveryRow | null;
    health: Health;
};

export type Status = "all" | "live" | "failing" | "rolledBack";
