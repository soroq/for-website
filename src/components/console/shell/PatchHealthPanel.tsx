import { healthOf } from "@/components/console/helpers/health";
import { REASON_EXPLAINED } from "@/constants/console/health";
import { type Health } from "@/types/console/health";
import type { PatchHealthPanelProps } from "@/types/console/shell/PatchHealthPanel";
import { DeliveryDetails } from "./DeliveryDetails";
import { DeliverySummary } from "./DeliverySummary";

export function PatchHealthPanel({
    patchId,
    delivery,
    identity,
    loading,
    error,
    raw,
    onRollback,
    onOpenDeviceHealth,
}: PatchHealthPanelProps) {
    if (!patchId) {
        return (
            <div className="rounded-lg border border-border bg-card p-5">
                <p className="text-sm font-semibold">Choose a patch</p>
                <p className="mt-1 text-sm text-muted-foreground">
                    Open one from the Patches list to see what devices reported about it.
                </p>
            </div>
        );
    }

    const h: Health | null = delivery ? healthOf(delivery) : null;

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
            {error ? (
                <p className="rounded-md border border-[#c0392b]/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                </p>
            ) : null}
            <section className="rounded-lg border border-border bg-card p-5">
                <DeliverySummary
                    delivery={delivery}
                    identity={identity}
                    h={h}
                    loading={loading}
                    patchId={patchId}
                    onOpenDeviceHealth={onOpenDeviceHealth}
                    onRollback={onRollback}
                />
                {delivery ? <DeliveryDetails delivery={delivery} /> : null}
                {delivery?.failureClasses.length ? (
                    <div className="mt-5 border-t border-border pt-4">
                        <p className="text-sm font-semibold">Why devices failed</p>
                        <ul className="mt-2 grid gap-2">
                            {delivery.failureClasses.map((c) => (
                                <li
                                    key={c.label}
                                    className="text-sm"
                                >
                                    <span className="font-medium">{c.title}</span>
                                    <span className="text-muted-foreground">
                                        {" "}
                                        · {c.count} {c.count === 1 ? "device" : "devices"}
                                    </span>
                                    <p className="text-muted-foreground">
                                        {REASON_EXPLAINED[c.label] ?? ""}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </section>

            <section>
                <h2 className="text-base font-semibold">Identity</h2>
                <dl className="mt-3 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                    {identity.map((row) => (
                        <div
                            key={row.label}
                            className="min-w-0 bg-card px-4 py-3"
                        >
                            <dt className="text-xs text-muted-foreground">{row.label}</dt>
                            <dd
                                className="mt-0.5 truncate font-mono text-xs text-foreground"
                                title={row.value}
                            >
                                {row.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            {raw ? (
                <details className="rounded-lg border border-border bg-card">
                    <summary className="cursor-pointer px-4 py-2.5 text-sm text-secondary-foreground">
                        Server response
                    </summary>
                    <pre className="max-h-80 overflow-auto border-t border-border p-4 text-xs leading-5 text-secondary-foreground">
                        {JSON.stringify(raw, null, 2)}
                    </pre>
                </details>
            ) : null}
        </div>
    );
}
