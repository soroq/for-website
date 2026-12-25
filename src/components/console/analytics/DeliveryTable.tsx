import { Reasons } from "@/components/console/analytics/Reasons";
import { healthOf, pct, rate } from "@/components/console/helpers/health";
import { HEALTH } from "@/constants/console/health";
import type { DeliveryTableProps } from "@/types/console/analytics/DeliveryTable";

export function DeliveryTable({
    orderedFiltered,
    selectedPatchId,
    setSelectedPatchId,
}: DeliveryTableProps) {
    return (
        <div
            role="region"
            aria-label="Patch delivery"
            tabIndex={0}
            className="focus-ring overflow-x-auto"
        >
            <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-xs text-muted-foreground">
                    <tr className="border-b border-border">
                        <th className="px-4 py-2 font-medium">Patch</th>
                        <th className="px-4 py-2 font-medium">Release</th>
                        <th className="px-4 py-2 text-right font-medium">Booted</th>
                        <th className="px-4 py-2 text-right font-medium">Failed</th>
                        <th className="px-4 py-2 font-medium">Success</th>
                        <th className="px-4 py-2 font-medium">Reasons</th>
                    </tr>
                </thead>
                <tbody>
                    {orderedFiltered.map((row) => {
                        const h = healthOf(row);
                        const r = rate(row.successfulDevices, row.failedDevices);
                        const isSelected = row.patchId === selectedPatchId;

                        return (
                            <tr
                                key={row.patchId}
                                onClick={() => setSelectedPatchId(isSelected ? "" : row.patchId)}
                                className={`cursor-pointer border-b border-border align-top last:border-0 ${isSelected ? "bg-muted" : "hover:bg-muted"}`}
                            >
                                <td className="px-4 py-2.5">
                                    <button
                                        type="button"
                                        aria-label={`Patch #${row.patchNumber} on ${row.releaseId}, ${HEALTH[h].label}`}
                                        aria-pressed={isSelected}
                                        className="focus-ring flex items-center gap-2 rounded font-semibold"
                                    >
                                        <span
                                            className={`size-2 shrink-0 rounded-full ${HEALTH[h].dot}`}
                                        />
                                        #{row.patchNumber}
                                    </button>
                                </td>
                                <td
                                    className="max-w-[300px] truncate px-4 py-2.5 font-mono text-xs text-secondary-foreground"
                                    title={row.releaseId}
                                >
                                    {row.releaseId}
                                    <span className="ml-1 font-sans text-muted-foreground">
                                        {row.channel}
                                    </span>
                                </td>
                                <td className="px-4 py-2.5 text-right tabular-nums">
                                    {row.observed ? row.successfulDevices : "—"}
                                </td>
                                <td
                                    className={`px-4 py-2.5 text-right tabular-nums ${row.failedDevices ? "font-semibold text-destructive" : ""}`}
                                >
                                    {row.observed ? row.failedDevices : "—"}
                                </td>
                                <td className="px-4 py-2.5">
                                    {r === null ? (
                                        <span className={`text-xs ${HEALTH[h].text}`}>
                                            {h === "rolledBack" ? "rolled back" : "no reports"}
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <span className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                                                <span
                                                    className={`block h-full ${r < 1 ? "bg-[#c0392b]" : "bg-brand"}`}
                                                    style={{ width: `${Math.max(6, r * 100)}%` }}
                                                />
                                            </span>
                                            <span className="text-xs tabular-nums">{pct(r)}</span>
                                        </span>
                                    )}
                                </td>
                                <td className="px-4 py-2.5">
                                    <Reasons row={row} />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
