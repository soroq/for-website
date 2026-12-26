import { HealthBadge } from "@/components/console/shared/HealthBadge";
import { TableShell } from "@/components/console/shared/TableShell";
import { Th } from "@/components/console/shared/Th";
import { Button } from "@/components/ui/button";
import { type Health } from "@/types/console/health";
import { type Patch } from "@/types/console/model";
import type { PatchesTableProps } from "@/types/console/patches/PatchesTable";
import { RotateCcw } from "lucide-react";
import { MobilePatches } from "./MobilePatches";
import { PatchTableRow } from "./PatchTableRow";

export function PatchesTable({
    rows,
    showVersion = true,
    onInspect,
    onRollback,
}: PatchesTableProps) {
    const actions = (patch: Patch) => (
        <div className="flex flex-wrap justify-end gap-1.5">
            <Button
                type="button"
                variant="outline"
                className="h-9 border-border bg-card px-2.5 text-foreground hover:bg-secondary"
                onClick={() => onInspect(patch.id)}
            >
                Details
            </Button>
            {!patch.rolledBack ? (
                <Button
                    type="button"
                    variant="outline"
                    className="h-9 border-border bg-card px-2.5 text-destructive hover:border-[#c0392b]/40 hover:bg-destructive/10"
                    onClick={() => onRollback(patch.id)}
                    aria-label={`Roll back patch ${patch.number}`}
                    title="Roll back"
                >
                    <RotateCcw className="size-3.5" />
                </Button>
            ) : null}
        </div>
    );

    const status = (patch: Patch, health: Health) => (
        <div>
            <HealthBadge health={health} />
            {patch.channel !== "stable" || patch.rolloutPercent < 100 ? (
                <span className="mt-0.5 block text-xs text-muted-foreground">
                    {patch.channel !== "stable" ? `${patch.channel} channel` : ""}
                    {patch.channel !== "stable" && patch.rolloutPercent < 100 ? " · " : ""}
                    {patch.rolloutPercent < 100 ? `${patch.rolloutPercent}% rollout` : ""}
                </span>
            ) : null}
        </div>
    );

    const compact = (
        <MobilePatches
            rows={rows}
            showVersion={showVersion}
            status={status}
            actions={actions}
        />
    );

    return (
        <TableShell
            label="Patches"
            compact={compact}
            minWidth={860}
        >
            <thead className="border-b border-border">
                <tr>
                    <Th>Patch</Th>
                    {showVersion ? <Th>Version</Th> : null}
                    <Th>Health on devices</Th>
                    <Th align="right">Booted</Th>
                    <Th align="right">Failed</Th>
                    <Th>Kind</Th>
                    <Th>Published</Th>
                    <Th />
                </tr>
            </thead>
            <tbody className="divide-y divide-border">
                {rows.map(({ patch, version, platform, platformRaw, delivery, health }) => (
                    <PatchTableRow
                        key={patch.id}
                        patch={patch}
                        onInspect={onInspect}
                        showVersion={showVersion}
                        version={version}
                        platform={platform}
                        platformRaw={platformRaw}
                        status={status}
                        health={health}
                        delivery={delivery}
                        actions={actions}
                    />
                ))}
            </tbody>
        </TableShell>
    );
}
