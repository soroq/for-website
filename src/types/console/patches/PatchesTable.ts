import { type PatchRow } from "@/types/console/patches";

export type PatchesTableProps = {
    rows: PatchRow[];
    showVersion?: boolean;
    onInspect: (patchId: string) => void;
    onRollback: (patchId: string) => void;
};
