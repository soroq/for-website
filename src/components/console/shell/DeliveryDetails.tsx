import { pct, rate } from "@/components/console/helpers/health";
import type { DeliveryDetailsProps } from "@/types/console/shell/DeliveryDetails";

export function DeliveryDetails({ delivery }: DeliveryDetailsProps) {
    return (
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            <div>
                <dt className="text-xs text-muted-foreground">Booted cleanly</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums">
                    {pct(rate(delivery.successfulDevices, delivery.failedDevices))}
                </dd>
            </div>
            <div>
                <dt className="text-xs text-muted-foreground">Devices booted</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums">
                    {delivery.successfulDevices}
                </dd>
            </div>
            <div>
                <dt className="text-xs text-muted-foreground">Devices failed</dt>
                <dd
                    className={`mt-0.5 text-xl font-semibold tabular-nums ${delivery.failedDevices ? "text-destructive" : ""}`}
                >
                    {delivery.failedDevices}
                </dd>
            </div>
            <div>
                <dt className="text-xs text-muted-foreground">State</dt>
                <dd className="mt-0.5 text-xl font-semibold">
                    {delivery.rolledBack ? "Rolled back" : "Live"}
                </dd>
            </div>
        </dl>
    );
}
