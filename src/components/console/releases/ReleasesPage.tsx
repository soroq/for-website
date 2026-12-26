import { shortId } from "@/components/console/helpers/model";
import { Code } from "@/components/console/shared/Code";
import { EmptyCard } from "@/components/console/shared/EmptyCard";
import { TableShell } from "@/components/console/shared/TableShell";
import { Th } from "@/components/console/shared/Th";
import type { ReleasesPageProps } from "@/types/console/releases/ReleasesPage";
import { MobileReleases } from "./MobileReleases";
import { ReleaseRow } from "./ReleaseRow";

export function ReleasesPage({ versions, patchRows, loading, onOpenRelease }: ReleasesPageProps) {
    if (loading && !versions.length)
        return <div className="h-48 animate-pulse rounded-lg border border-border bg-card" />;

    if (!versions.length) {
        return (
            <EmptyCard title="No releases yet">
                Register the build you ship to the store with <Code>soroq release android</Code> or{" "}
                <Code>soroq release ios</Code>.
            </EmptyCard>
        );
    }

    const compact = (
        <MobileReleases
            versions={versions}
            patchRows={patchRows}
            onOpenRelease={onOpenRelease}
        />
    );

    return (
        <TableShell
            label="Releases"
            compact={compact}
            minWidth={820}
        >
            <thead className="border-b border-border">
                <tr>
                    <Th>Release</Th>
                    <Th>Platform</Th>
                    <Th>Engine</Th>
                    <Th align="right">Patches</Th>
                    <Th>Registered</Th>
                    <Th />
                </tr>
            </thead>
            {versions.map((v) => (
                <tbody
                    key={v.key}
                    className="border-b border-border last:border-b-0"
                >
                    <tr className="bg-muted">
                        <td
                            colSpan={6}
                            className="px-4 py-2"
                        >
                            <span className="flex items-center gap-2">
                                <span className="font-semibold">{v.version}</span>
                                {v.disambiguator ? (
                                    <span className="font-mono text-[0.7rem] text-muted-foreground">
                                        {v.disambiguator}
                                    </span>
                                ) : null}
                                {v.channel !== "stable" ? (
                                    <span className="text-xs text-muted-foreground">
                                        {v.channel} channel
                                    </span>
                                ) : null}
                                {v.runtimeId ? (
                                    <span
                                        className="ml-auto font-mono text-[0.7rem] text-muted-foreground"
                                        title={`Runtime ${v.runtimeId}`}
                                    >
                                        runtime {shortId(v.runtimeId)}
                                    </span>
                                ) : null}
                            </span>
                        </td>
                    </tr>
                    {v.releases.map((release) => (
                        <ReleaseRow
                            key={release.id}
                            release={release}
                            onOpenRelease={onOpenRelease}
                            patchRows={patchRows}
                        />
                    ))}
                </tbody>
            ))}
        </TableShell>
    );
}
