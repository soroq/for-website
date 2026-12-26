import { patchHealth } from "@/components/console/helpers/health";
import { formatCount, formatDateTime } from "@/components/console/helpers/model";
import { Absent } from "@/components/console/shared/Absent";
import { HealthBadge } from "@/components/console/shared/HealthBadge";
import { PlatformChips } from "@/components/console/shared/PlatformChips";
import type { VersionRowViewProps } from "@/types/console/overview/VersionRowView";
import { ChevronRight } from "lucide-react";

export function VersionRowView({ row, split, loading, onOpen }: VersionRowViewProps) {
    const installs = row.installs;

    const platformCell = (value: number | undefined | null) => {
        if (installs && installs.split) return formatCount(value ?? 0);
        if (loading) return <span className="text-muted-foreground">…</span>;

        return <Absent />;
    };

    const latest = row.patches.latest;

    function renderInstalls() {
        if (installs) return formatCount(installs.total);
        if (loading) return <span className="text-muted-foreground">…</span>;

        return <Absent title="No phone has checked in on this build yet" />;
    }

    return (
        <tr
            className="cursor-pointer hover:bg-muted"
            onClick={onOpen}
        >
            <td className="px-4 py-3">
                <button
                    type="button"
                    className="focus-ring rounded text-left"
                    onClick={(event) => {
                        event.stopPropagation();
                        onOpen();
                    }}
                >
                    <span className="flex items-center gap-2">
                        <span className="font-semibold">{row.version}</span>
                        {row.disambiguator ? (
                            <span className="font-mono text-[0.7rem] text-muted-foreground">
                                {row.disambiguator}
                            </span>
                        ) : null}
                        <PlatformChips platforms={row.platforms} />
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                        {row.channel !== "stable" ? `${row.channel} channel · ` : ""}Registered{" "}
                        {formatDateTime(row.registeredAt)}
                    </span>
                </button>
            </td>
            {split ? (
                <>
                    <td className="px-4 py-3 text-right tabular-nums text-secondary-foreground">
                        {platformCell(installs?.android?.devices)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-secondary-foreground">
                        {platformCell(installs?.ios?.devices)}
                    </td>
                </>
            ) : null}
            <td className="px-4 py-3 text-right font-semibold tabular-nums">{renderInstalls()}</td>
            <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                {installs ? formatCount(installs.active24h) : <Absent />}
            </td>
            <td className="px-4 py-3">
                {latest ? (
                    <span className="block">
                        <HealthBadge
                            health={patchHealth(latest.delivery, latest.patch.rolledBack)}
                            suffix={` · #${latest.patch.number}`}
                        />
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                            {row.patches.live} live
                            {row.patches.rolledBack
                                ? ` · ${row.patches.rolledBack} rolled back`
                                : ""}
                        </span>
                    </span>
                ) : (
                    <span className="text-muted-foreground">None</span>
                )}
            </td>
            <td className="px-3 py-3 text-right">
                <ChevronRight
                    className="ml-auto size-4 text-muted-foreground"
                    aria-hidden="true"
                />
            </td>
        </tr>
    );
}
