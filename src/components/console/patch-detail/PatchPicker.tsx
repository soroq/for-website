import { formatCount, platformName } from "@/components/console/helpers/model";
import type { PatchPickerProps } from "@/types/console/patch-detail/PatchPicker";

export function PatchPicker({ patchId, onChoose, choices, chosen }: PatchPickerProps) {
    return (
        <label className="mt-5 grid max-w-2xl gap-1 text-xs text-muted-foreground">
            Patch
            <select
                value={patchId}
                onChange={(event) => onChoose(event.target.value)}
                className="focus-ring h-10 min-w-0 w-full rounded-md border border-border bg-card px-2.5 text-sm text-foreground"
            >
                <option value="">Choose a live patch…</option>
                {patchId && !choices.some((c) => c.patch.id === patchId) ? (
                    <option value={patchId}>
                        {chosen
                            ? `#${chosen.patch.number} on ${chosen.version} (rolled back)`
                            : patchId}
                    </option>
                ) : null}
                {choices.map((c) => (
                    <option
                        key={c.patch.id}
                        value={c.patch.id}
                    >
                        #{c.patch.number} on {c.version} · {platformName(c.platform, c.platformRaw)}
                        {c.health === "failing" && c.delivery
                            ? ` · failing on ${formatCount(c.delivery.failedDevices)}`
                            : ""}
                        {c.health === "healthy" && c.delivery
                            ? ` · ${formatCount(c.delivery.successfulDevices)} booted`
                            : ""}
                    </option>
                ))}
            </select>
        </label>
    );
}
