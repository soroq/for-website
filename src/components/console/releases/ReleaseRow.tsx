import { formatDateTime, platformName } from "@/components/console/helpers/model";
import { engineLabel } from "@/components/console/releases/helpers/engineLabel";
import { patchCount } from "@/components/console/releases/helpers/patchCount";
import { Absent } from "@/components/console/shared/Absent";
import type { ReleaseRowProps } from "@/types/console/releases/ReleaseRow";
import { ChevronRight } from "lucide-react";

export function ReleaseRow({ release, onOpenRelease, patchRows }: ReleaseRowProps) {
    return (
        <tr
            key={release.id}
            className="cursor-pointer hover:bg-muted"
            onClick={() => onOpenRelease(release.id)}
        >
            <td className="px-4 py-2.5">
                <button
                    type="button"
                    className="focus-ring rounded text-left font-mono text-xs [overflow-wrap:anywhere]"
                    onClick={(event) => {
                        event.stopPropagation();
                        onOpenRelease(release.id);
                    }}
                >
                    {release.id}
                </button>
            </td>
            <td className="px-4 py-2.5">{platformName(release.platform, release.platformRaw)}</td>
            <td
                className="px-4 py-2.5 font-mono text-xs text-secondary-foreground [overflow-wrap:anywhere]"
                title={release.engineRevision}
            >
                {engineLabel(release.engineRevision) || (
                    <Absent title="Not recorded for this release" />
                )}
            </td>
            <td className="px-4 py-2.5 text-right tabular-nums">
                {patchCount(patchRows, release.id)}
            </td>
            <td className="px-4 py-2.5 text-muted-foreground">
                {formatDateTime(release.createdAt)}
            </td>
            <td className="px-3 py-2.5 text-right">
                <ChevronRight
                    className="ml-auto size-4 text-muted-foreground"
                    aria-hidden="true"
                />
            </td>
        </tr>
    );
}
