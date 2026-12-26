import { formatCount } from "@/components/console/helpers/model";
import type { SelectedPatchProps } from "@/types/console/patch-detail/SelectedPatch";

export function SelectedPatch({ chosen }: SelectedPatchProps) {
    return (
        <dl className="mt-4 grid max-w-2xl gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {[
                ["Patch", `#${chosen.patch.number} on ${chosen.version}`],
                [
                    "Devices booted",
                    chosen.delivery?.observed
                        ? formatCount(chosen.delivery.successfulDevices)
                        : "No reports",
                ],
                [
                    "Devices failing",
                    chosen.delivery?.observed
                        ? formatCount(chosen.delivery.failedDevices)
                        : "No reports",
                ],
            ].map(([label, value]) => (
                <div
                    key={label}
                    className="bg-card px-3 py-2"
                >
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
                </div>
            ))}
        </dl>
    );
}
