import { REASON_EXPLAINED } from "@/constants/console/health";
import { type PatchDeliveryRow } from "@/types/console/analytics";

export function Reasons({ row }: { row: PatchDeliveryRow }) {
    if (!row.failureClasses.length) return <span className="text-xs text-muted-foreground">—</span>;

    return (
        <div className="flex flex-wrap gap-1.5">
            {row.failureClasses.map((entry) => (
                <span
                    key={entry.label}
                    title={REASON_EXPLAINED[entry.label] ?? entry.label}
                    className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive"
                >
                    {entry.title} ×{entry.count}
                </span>
            ))}
        </div>
    );
}
