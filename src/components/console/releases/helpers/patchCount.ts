import { type PatchRow } from "@/types/console/patches";

export function patchCount(rows: PatchRow[], releaseId: string) {
    return rows.filter((r) => r.patch.releaseId === releaseId).length;
}
