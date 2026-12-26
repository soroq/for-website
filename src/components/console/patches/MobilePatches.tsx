import {
    formatCount,
    formatDateTime,
    patchKindLabel,
    platformName,
} from "@/components/console/helpers/model";
import type { MobilePatchesProps } from "@/types/console/patches/MobilePatches";

export function MobilePatches({ rows, showVersion, status, actions }: MobilePatchesProps) {
    return (
        <ul aria-label="Patches">
            {rows.map(({ patch, version, platform, platformRaw, delivery, health }) => (
                <li
                    key={patch.id}
                    className="grid min-w-0 gap-3 p-4 text-sm"
                >
                    <div className="flex flex-wrap justify-between gap-2">
                        <div className="min-w-0">
                            <p className="font-semibold">Patch #{patch.number}</p>
                            {showVersion && (
                                <p>
                                    {version} · {platformName(platform, platformRaw)}
                                </p>
                            )}
                        </div>
                        {status(patch, health)}
                    </div>
                    <div className="min-w-0 text-xs leading-5 text-muted-foreground">
                        <p className="truncate font-mono">{patch.id}</p>
                        <p>
                            {patchKindLabel(patch.kind)} · {formatDateTime(patch.createdAt)}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        {delivery?.observed ? (
                            <p>
                                {formatCount(delivery.successfulDevices)} booted ·{" "}
                                <span className={delivery.failedDevices ? "text-destructive" : ""}>
                                    {formatCount(delivery.failedDevices)} failed
                                </span>
                            </p>
                        ) : (
                            <p className="text-muted-foreground">No reports yet</p>
                        )}
                        {actions(patch)}
                    </div>
                </li>
            ))}
        </ul>
    );
}
