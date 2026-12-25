import { pct } from "@/components/console/helpers/health";
import { Button } from "@/components/ui/button";
import { HEALTH } from "@/constants/console/health";
import type { HealthSummaryProps } from "@/types/console/analytics/HealthSummary";

export function HealthSummary({
    verdict,
    setFilter,
    setSelectedPatchId,
    failingLive,
    overall,
    view,
}: HealthSummaryProps) {
    return (
        <section className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                    <span
                        className={`size-3 shrink-0 rounded-full ${HEALTH[verdict.tone].dot} ${verdict.tone === "failing" ? "animate-pulse motion-reduce:animate-none" : ""}`}
                    />
                    <p
                        className={`text-lg font-semibold ${verdict.tone === "failing" ? "text-destructive" : "text-foreground"}`}
                    >
                        {verdict.text}
                    </p>
                </div>
                {verdict.tone === "failing" ? (
                    <Button
                        type="button"
                        className="h-9 self-start border border-[#c0392b]/40 bg-card text-destructive shadow-none hover:bg-destructive/10 md:self-auto"
                        onClick={() => {
                            setFilter("failing");
                            setSelectedPatchId(failingLive[0].patchId);
                        }}
                    >
                        Review failing patches
                    </Button>
                ) : null}
            </div>
            <dl className="grid grid-cols-2 border-t border-border sm:grid-cols-5">
                {[
                    ["Success rate", pct(overall), "of devices that reported"],
                    [
                        "Devices booted",
                        String(view.totals.successfulDevices),
                        "ran a patch cleanly",
                    ],
                    [
                        "Devices failed",
                        String(view.totals.failedDevices),
                        "crashed, froze or refused",
                    ],
                    [
                        "Patches reporting",
                        `${view.totals.observedPatches} of ${view.totals.patches}`,
                        "heard from a device",
                    ],
                    [
                        "Rolled back",
                        String(view.totals.rolledBackPatches),
                        "withdrawn from devices",
                    ],
                ].map(([label, value, hint], index) => (
                    <div
                        key={label}
                        className={`px-5 py-4 ${index ? "sm:border-l" : ""} border-border ${index > 1 ? "border-t sm:border-t-0" : ""}`}
                    >
                        <dt className="text-xs text-muted-foreground">{label}</dt>
                        <dd
                            className={`mt-1 text-2xl font-semibold tabular-nums ${label === "Devices failed" && view.totals.failedDevices ? "text-destructive" : "text-foreground"}`}
                        >
                            {value}
                        </dd>
                        <dd className="mt-0.5 text-xs text-muted-foreground">{hint}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
