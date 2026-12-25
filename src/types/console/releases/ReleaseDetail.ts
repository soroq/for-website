import { type PatchRow } from "@/types/console/patches";
import { type VersionRow } from "@/types/console/versions";

export type ReleaseDetailProps = {
    version: VersionRow;
    patchRows: PatchRow[];
    onBack: () => void;
    onInspect: (patchId: string) => void;
    onRollback: (patchId: string) => void;
};
