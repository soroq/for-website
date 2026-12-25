import { type AppDigest } from "@/types/console/shell";
import { type VersionRow } from "@/types/console/versions";

export type NeedsAttentionProps = {
    digest: AppDigest;
    versions: VersionRow[];
    onOpenRollback: (patchId: string) => void;
};
