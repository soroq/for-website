import { type Health } from "@/types/console/health";
import { type Patch } from "@/types/console/model";
import { type PatchRow } from "@/types/console/patches";
import type { JSX } from "react";

export type MobilePatchesProps = {
    rows: PatchRow[];
    showVersion: boolean;
    status: (patch: Patch, health: Health) => JSX.Element;
    actions: (patch: Patch) => JSX.Element;
};
