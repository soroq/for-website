import type { PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import { type Patch, type Platform } from "@/types/console/model";
import type { JSX } from "react";

export type PatchTableRowProps = {
    patch: Patch;
    onInspect: (patchId: string) => void;
    showVersion: boolean;
    version: string;
    platform: Platform;
    platformRaw: string;
    status: (patch: Patch, health: Health) => JSX.Element;
    health: Health;
    delivery: PatchDeliveryRow | null;
    actions: (patch: Patch) => JSX.Element;
};
