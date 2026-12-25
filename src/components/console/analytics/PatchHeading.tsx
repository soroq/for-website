import { HEALTH } from "@/constants/console/health";
import type { PatchHeadingProps } from "@/types/console/analytics/PatchHeading";
import { X } from "lucide-react";

export function PatchHeading({ row, h, onClose }: PatchHeadingProps) {
    return (
        <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
                <p className="text-lg font-semibold">Patch #{row.patchNumber}</p>
                <p
                    className="mt-0.5 truncate font-mono text-xs text-muted-foreground"
                    title={row.releaseId}
                >
                    {row.releaseId}
                </p>
                <p
                    className={`mt-2 inline-flex items-center gap-1.5 text-sm font-medium ${HEALTH[h].text}`}
                >
                    <span className={`size-2 rounded-full ${HEALTH[h].dot}`} />
                    {HEALTH[h].label}
                </p>
            </div>
            <button
                type="button"
                onClick={onClose}
                className="focus-ring rounded p-1 text-muted-foreground hover:text-foreground"
                aria-label="Close patch details"
            >
                <X className="size-4" />
            </button>
        </div>
    );
}
