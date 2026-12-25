import { formatDateTime, patchKindLabel, platformName } from "@/components/console/helpers/model";
import { type PatchRow } from "@/types/console/patches";

export function identityOf(row: PatchRow | null, patchId: string) {
    if (!row) return [{ label: "Patch id", value: patchId }];
    const { patch } = row;

    return [
        { label: "Patch id", value: patch.id },
        { label: "Patch number", value: `#${patch.number}` },
        {
            label: "Version",
            value: `${row.version} · ${platformName(row.platform, row.platformRaw)}`,
        },
        { label: "Release", value: patch.releaseId },
        {
            label: "Channel",
            value:
                patch.channel +
                (patch.rolloutPercent < 100 ? ` · ${patch.rolloutPercent}% rollout` : ""),
        },
        { label: "Kind", value: patchKindLabel(patch.kind) },
        { label: "Runtime", value: patch.runtimeId || "Not recorded" },
        { label: "Published", value: formatDateTime(patch.createdAt) },
    ];
}
