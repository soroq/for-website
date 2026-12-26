import { healthOf } from "@/components/console/helpers/health";
import { HEALTH } from "@/constants/console/health";
import type { ReleaseHistoryProps } from "@/types/console/analytics/ReleaseHistory";
import { type Health } from "@/types/console/health";

export function ReleaseHistory({
    counts,
    releases,
    selectedPatchId,
    setSelectedPatchId,
}: ReleaseHistoryProps) {
    return (
        <section className="rounded-lg border border-border bg-card p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-base font-semibold">Patch timeline</h2>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    {(Object.keys(HEALTH) as Health[]).map((h) => (
                        <li
                            key={h}
                            className="flex items-center gap-1.5"
                        >
                            <span className={`size-2.5 rounded-sm border ${HEALTH[h].block}`} />
                            {HEALTH[h].label}{" "}
                            <span className="tabular-nums text-muted-foreground">{counts[h]}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mt-4 grid gap-2.5">
                {releases.map(({ release, patches }) => (
                    <div
                        key={release}
                        className="grid gap-2 sm:grid-cols-[minmax(0,340px)_1fr] sm:items-center"
                    >
                        <p
                            className="truncate font-mono text-xs text-secondary-foreground"
                            title={release}
                        >
                            {release}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {patches.map((row) => {
                                const h = healthOf(row);
                                const isSelected = row.patchId === selectedPatchId;

                                return (
                                    <button
                                        key={row.patchId}
                                        type="button"
                                        onClick={() =>
                                            setSelectedPatchId(isSelected ? "" : row.patchId)
                                        }
                                        aria-label={`Patch #${row.patchNumber} on ${release}, ${HEALTH[h].label}`}
                                        title={`Patch #${row.patchNumber}: ${HEALTH[h].label}${row.observed ? ` (${row.successfulDevices} booted, ${row.failedDevices} failed)` : ""}`}
                                        aria-pressed={isSelected}
                                        className={`focus-ring grid h-8 min-w-8 place-items-center rounded border px-1.5 text-xs font-semibold tabular-nums transition-shadow ${HEALTH[h].block} ${isSelected ? "ring-2 ring-foreground ring-offset-2" : ""}`}
                                    >
                                        {row.patchNumber}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
