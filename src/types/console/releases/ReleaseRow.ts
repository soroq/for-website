import type { Release } from "@/types/console/model";
import { type PatchRow } from "@/types/console/patches";

export type ReleaseRowProps = {
    release: Release;
    onOpenRelease: (releaseId: string) => void;
    patchRows: PatchRow[];
};
