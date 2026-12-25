import { type AppDigest } from "@/types/console/shell";
import { type VersionRow } from "@/types/console/versions";

export type Props = {
    digest: AppDigest;
    versions: VersionRow[];
    installsUnavailable: string;
    installsLoading: boolean;
    onOpenDeviceHealth: () => void;
    onOpenVersion: (row: VersionRow) => void;
    onOpenRollback: (patchId: string) => void;
    onOpenReleases: () => void;
};
