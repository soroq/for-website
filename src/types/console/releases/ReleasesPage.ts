import { type PatchRow } from "@/types/console/patches";
import { type VersionRow } from "@/types/console/versions";

export type ReleasesPageProps = {
    versions: VersionRow[];
    patchRows: PatchRow[];
    loading: boolean;
    onOpenRelease: (releaseId: string) => void;
};
