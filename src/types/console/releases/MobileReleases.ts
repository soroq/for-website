import { type PatchRow } from "@/types/console/patches";
import { type VersionRow } from "@/types/console/versions";

export type MobileReleasesProps = {
    versions: VersionRow[];
    patchRows: PatchRow[];
    onOpenRelease: (releaseId: string) => void;
};
