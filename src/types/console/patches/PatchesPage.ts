import { type PatchRow } from "@/types/console/patches";
import { type VersionRow } from "@/types/console/versions";

export type PatchesPageProps = {
    rows: PatchRow[];
    versions: VersionRow[];
    loading: boolean;
    error: string;
    onInspect: (patchId: string) => void;
    onRollback: (patchId: string) => void;
};
