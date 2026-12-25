import type { VersionRow } from "@/types/console/versions";

export type MobileVersionsProps = {
    versions: VersionRow[];
    onOpenVersion: (row: VersionRow) => void;
};
