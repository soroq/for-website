import {
    formatCount,
    formatDateTime,
    patchKindLabel,
    platformName,
} from "@/components/console/helpers/model";
import { Absent } from "@/components/console/shared/Absent";
import type { PatchTableRowProps } from "@/types/console/patches/PatchTableRow";

export function PatchTableRow({
    patch,
    onInspect,
    showVersion,
    version,
    platform,
    platformRaw,
    status,
    health,
    delivery,
    actions,
}: PatchTableRowProps) {
    return (
        <tr
            key={patch.id}
            className="hover:bg-muted"
        >
            <td className="px-4 py-3">
                <button
                    type="button"
                    className="focus-ring rounded text-left"
                    onClick={() => onInspect(patch.id)}
                >
                    <span
                        className={`block font-semibold ${patch.rolledBack ? "text-muted-foreground line-through" : ""}`}
                    >
                        #{patch.number}
                    </span>
                    <span
                        className="block max-w-[30ch] truncate font-mono text-[0.7rem] text-muted-foreground"
                        title={patch.id}
                    >
                        {patch.id}
                    </span>
                </button>
            </td>
            {showVersion ? (
                <td className="px-4 py-3">
                    <span className="block">{version}</span>
                    <span className="block text-xs text-muted-foreground">
                        {platformName(platform, platformRaw)}
                    </span>
                </td>
            ) : null}
            <td className="px-4 py-3">{status(patch, health)}</td>
            <td className="px-4 py-3 text-right tabular-nums">
                {delivery?.observed ? (
                    formatCount(delivery.successfulDevices)
                ) : (
                    <Absent title="No device has reported on this patch" />
                )}
            </td>
            <td
                className={`px-4 py-3 text-right tabular-nums ${delivery?.failedDevices ? "font-semibold text-destructive" : ""}`}
            >
                {delivery?.observed ? (
                    formatCount(delivery.failedDevices)
                ) : (
                    <Absent title="No device has reported on this patch" />
                )}
            </td>
            <td className="px-4 py-3 text-secondary-foreground">{patchKindLabel(patch.kind)}</td>
            <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                {formatDateTime(patch.createdAt)}
            </td>
            <td className="px-4 py-3">{actions(patch)}</td>
        </tr>
    );
}
