import { healthOf, pct, rate } from "@/components/console/helpers/health";
import { CopyButton } from "@/components/shared/commands/CopyButton";
import { REASON_EXPLAINED } from "@/constants/console/health";
import type { PatchDetailsProps } from "@/types/console/analytics/PatchDetails";
import { PatchHeading } from "./PatchHeading";
import { RollbackAction } from "./RollbackAction";

export function PatchDetails({ row, onClose, onOpenRollback }: PatchDetailsProps) {
    const h = healthOf(row);
    const r = rate(row.successfulDevices, row.failedDevices);
    const rollbackCommand = `soroq rollback --patch-id ${row.patchId}`;

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
            <PatchHeading
                row={row}
                h={h}
                onClose={onClose}
            />

            <dl className="grid grid-cols-3 gap-3 rounded-md bg-muted p-3">
                <div>
                    <dt className="text-xs text-muted-foreground">Booted</dt>
                    <dd className="text-lg font-semibold tabular-nums">
                        {row.observed ? row.successfulDevices : "—"}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs text-muted-foreground">Failed</dt>
                    <dd
                        className={`text-lg font-semibold tabular-nums ${row.failedDevices ? "text-destructive" : ""}`}
                    >
                        {row.observed ? row.failedDevices : "—"}
                    </dd>
                </div>
                <div>
                    <dt className="text-xs text-muted-foreground">Success</dt>
                    <dd className="text-lg font-semibold tabular-nums">{pct(r)}</dd>
                </div>
            </dl>

            {row.failureClasses.length ? (
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2">
                    <p className="text-sm font-semibold">Why devices failed</p>
                    {row.failureClasses.map((entry) => (
                        <div
                            key={entry.label}
                            className="rounded-md border border-[#c0392b]/20 bg-destructive/10 p-3"
                        >
                            <p className="text-sm font-medium text-destructive">
                                {entry.title} <span className="tabular-nums">×{entry.count}</span>
                            </p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {REASON_EXPLAINED[entry.label] ??
                                    "A reason this console does not describe yet."}
                            </p>
                        </div>
                    ))}
                </div>
            ) : null}

            <div className="grid gap-1.5 text-xs text-muted-foreground">
                <p>
                    Channel <span className="text-foreground">{row.channel}</span>
                    {row.track && row.track !== "stable" ? (
                        <>
                            {" "}
                            · track <span className="text-foreground">{row.track}</span>
                        </>
                    ) : null}
                </p>
                {row.observed ? (
                    <p>
                        {row.verifiedSuccessfulDevices + row.verifiedFailedDevices} of{" "}
                        {row.successfulDevices + row.failedDevices} reports came with a verified
                        identity.
                    </p>
                ) : null}
            </div>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2">
                <p className="text-sm font-semibold">Patch id</p>
                <div className="flex items-center gap-2">
                    <code
                        className="min-w-0 flex-1 rounded bg-muted px-2 py-1.5 text-xs leading-5 [overflow-wrap:anywhere]"
                        title={row.patchId}
                    >
                        {row.patchId}
                    </code>
                    <CopyButton
                        value={row.patchId}
                        label="Copy patch id"
                    />
                </div>
            </div>

            {!row.rolledBack ? (
                <RollbackAction
                    rollbackCommand={rollbackCommand}
                    onOpenRollback={onOpenRollback}
                    row={row}
                />
            ) : (
                <p className="border-t border-border pt-4 text-xs text-muted-foreground">
                    This patch has already been withdrawn from devices.
                </p>
            )}
        </div>
    );
}
