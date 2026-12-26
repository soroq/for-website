import { pct } from "@/components/console/helpers/health";
import { formatCount } from "@/components/console/helpers/model";
import { Code } from "@/components/console/shared/Code";
import { DeliveryPulse } from "@/components/console/shell/DeliveryPulse";
import { HealthDot } from "@/components/console/shell/HealthDot";
import { Button } from "@/components/ui/button";
import type { StatusBannerProps } from "@/types/console/overview/StatusBanner";
import { Activity, AlertTriangle } from "lucide-react";

export function StatusBanner({ digest, onOpenDeviceHealth }: StatusBannerProps) {
    if (digest.health === "loading" || digest.health === "unknown") {
        return (
            <section className="rounded-lg border border-border bg-card px-5 py-4">
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <HealthDot health={digest.health} />
                    {digest.verdict}
                </p>
            </section>
        );
    }

    if (digest.patches === 0) {
        return (
            <section className="flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <p className="text-sm font-semibold">No patches published yet</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Start with 10% of devices from your app folder using{" "}
                        <Code>soroq patch --platforms=android --rollout 10</Code> or{" "}
                        <Code>soroq patch --platforms=ios --rollout 10</Code>. Device reports will
                        appear here.
                    </p>
                </div>
            </section>
        );
    }

    const tone =
        digest.health === "failing"
            ? "border-destructive/40 bg-destructive/5"
            : "border-border bg-card";

    const facts = [
        { label: "Booted cleanly", value: pct(digest.successRate) },
        { label: "Devices on a patch", value: formatCount(digest.booted) },
        { label: "Devices failing", value: formatCount(digest.failed) },
        { label: "Patches", value: formatCount(digest.patches) },
        { label: "Rolled back", value: formatCount(digest.rolledBack) },
    ];

    function renderStatus() {
        if (digest.health === "failing")
            return "Devices are reporting crashes or refusals for a live patch. See why on Device health, or roll it back.";
        if (digest.health === "healthy")
            return "No devices reported a crash or refusal on a live patch.";

        return "Devices report on a patch the first time they start it.";
    }

    return (
        <section className={`rounded-lg border p-5 ${tone}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                    <p
                        className={`flex items-center gap-2 text-lg font-semibold ${digest.health === "failing" ? "text-destructive" : "text-foreground"}`}
                    >
                        {digest.health === "failing" ? (
                            <AlertTriangle className="size-5 shrink-0" />
                        ) : (
                            <HealthDot
                                health={digest.health}
                                className="size-2.5"
                            />
                        )}
                        {digest.verdict}
                    </p>
                    <p className="mt-1 max-w-xl text-sm leading-6 text-secondary-foreground">
                        {renderStatus()}
                    </p>
                </div>
                <Button
                    type="button"
                    variant="outline"
                    className="h-9 shrink-0 border-input bg-card text-foreground hover:bg-secondary"
                    onClick={onOpenDeviceHealth}
                >
                    <Activity className="size-4" />
                    Device health
                </Button>
            </div>
            <div className="mt-4">
                <DeliveryPulse rows={digest.pulse} />
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4 sm:grid-cols-3 lg:grid-cols-5">
                {facts.map((fact) => (
                    <div key={fact.label}>
                        <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                        <dd className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight">
                            {fact.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
