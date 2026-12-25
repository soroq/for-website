import { patchHealth } from "@/components/console/helpers/health";
import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Patch, type Release } from "@/types/console/model";
import { type PatchRow } from "@/types/console/patches";

export function buildPatchRows(
    patches: Patch[],
    releases: Release[],
    delivery: PatchDeliveryRow[],
): PatchRow[] {
    const releaseById = new Map(releases.map((r) => [r.id, r]));
    const deliveryById = new Map(delivery.map((d) => [d.patchId, d]));

    return patches
        .map((patch) => {
            const release = releaseById.get(patch.releaseId);
            const d = deliveryById.get(patch.id) ?? null;

            return {
                patch,
                version: release?.version ?? patch.releaseId,
                platform: release?.platform ?? "other",
                platformRaw: release?.platformRaw ?? "",
                delivery: d,
                health: patchHealth(d, patch.rolledBack),
            } satisfies PatchRow;
        })
        .sort((a, b) => b.patch.createdAt - a.patch.createdAt || b.patch.number - a.patch.number);
}
