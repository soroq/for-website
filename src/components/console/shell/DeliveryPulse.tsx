import { healthOf } from "@/components/console/helpers/health";
import { HEALTH } from "@/constants/console/health";
import type { DeliveryPulseProps } from "@/types/console/shell/DeliveryPulse";

export function DeliveryPulse({ rows, size = "md" }: DeliveryPulseProps) {
    const cell = size === "sm" ? "h-3 w-2" : "h-5 w-2.5";

    if (!rows.length) {
        return <p className="text-xs text-muted-foreground">No patches yet</p>;
    }

    return (
        <div
            className="flex flex-wrap items-end gap-[3px]"
            role="img"
            aria-label={`${rows.length} recent patches by device health`}
        >
            {rows.map((row) => {
                const h = healthOf(row);

                return (
                    <span
                        key={row.patchId}
                        title={`#${row.patchNumber} · ${row.releaseId} · ${HEALTH[h].label}`}
                        className={`${cell} rounded-[2px] border ${HEALTH[h].block}`}
                    />
                );
            })}
        </div>
    );
}
