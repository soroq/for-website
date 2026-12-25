import { Button } from "@/components/ui/button";
import { HEALTH } from "@/constants/console/health";
import type { DeliverySummaryProps } from "@/types/console/shell/DeliverySummary";
import { Activity, RotateCcw } from "lucide-react";

export function DeliverySummary({
    delivery,
    identity,
    h,
    loading,
    patchId,
    onOpenDeviceHealth,
    onRollback,
}: DeliverySummaryProps) {
    function renderHealth() {
        if (loading) return "Loading device reports…";
        if (h)
            return (
                <>
                    <span className={`size-2.5 rounded-full ${HEALTH[h].dot}`} />
                    {HEALTH[h].label}
                </>
            );

        return "No device reports for this patch";
    }

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                    Patch #
                    {delivery?.patchNumber ??
                        identity.find((r) => r.label === "Patch number")?.value}
                </p>
                <p
                    className={`mt-1 flex items-center gap-2 text-lg font-semibold ${h ? HEALTH[h].text : "text-muted-foreground"}`}
                >
                    {renderHealth()}
                </p>
                <p className="mt-1 break-all font-mono text-xs text-muted-foreground">{patchId}</p>
            </div>
            <div className="flex shrink-0 gap-2">
                <Button
                    type="button"
                    variant="outline"
                    className="h-9 border-input bg-card text-foreground hover:bg-secondary"
                    onClick={onOpenDeviceHealth}
                >
                    <Activity className="size-4" />
                    Device health
                </Button>
                {delivery && !delivery.rolledBack ? (
                    <Button
                        type="button"
                        className="h-9 bg-[#c0392b] text-white hover:bg-[#a53125]"
                        onClick={onRollback}
                    >
                        <RotateCcw className="size-4" />
                        Roll back
                    </Button>
                ) : null}
            </div>
        </div>
    );
}
