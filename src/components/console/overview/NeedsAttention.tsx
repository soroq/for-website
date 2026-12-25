import { formatCount } from "@/components/console/helpers/model";
import { SectionHeader } from "@/components/console/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import type { NeedsAttentionProps } from "@/types/console/overview/NeedsAttention";
import { RotateCcw } from "lucide-react";

export function NeedsAttention({ digest, versions, onOpenRollback }: NeedsAttentionProps) {
    const versionOf = (releaseId: string) =>
        versions.find((v) => v.releases.some((r) => r.id === releaseId))?.version ?? releaseId;

    return (
        <section>
            <SectionHeader
                title="Needs attention"
                description="Live patches that devices report failing."
            />
            <ul className="mt-3 divide-y divide-border overflow-hidden rounded-lg border border-[#c0392b]/30 bg-card">
                {digest.failing.map((row) => (
                    <li
                        key={row.patchId}
                        className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div className="min-w-0">
                            <p className="text-sm font-semibold">
                                Patch #{row.patchNumber}{" "}
                                <span className="font-normal text-muted-foreground">
                                    on {versionOf(row.releaseId)}
                                </span>
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                {formatCount(row.failedDevices)} failing ·{" "}
                                {formatCount(row.successfulDevices)} booted ·{" "}
                                {row.failureClasses.map((c) => c.title).join(", ") ||
                                    "no reason sent"}
                            </p>
                        </div>
                        <Button
                            type="button"
                            className="h-8 w-fit shrink-0 bg-[#c0392b] text-white hover:bg-[#a53125]"
                            onClick={() => onOpenRollback(row.patchId)}
                        >
                            <RotateCcw className="size-4" />
                            Roll back
                        </Button>
                    </li>
                ))}
            </ul>
        </section>
    );
}
