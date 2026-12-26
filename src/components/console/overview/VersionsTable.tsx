import { formatCount } from "@/components/console/helpers/model";
import { VersionRowView } from "@/components/console/overview/VersionRowView";
import { Code } from "@/components/console/shared/Code";
import { EmptyCard } from "@/components/console/shared/EmptyCard";
import { SectionHeader } from "@/components/console/shared/SectionHeader";
import { TableShell } from "@/components/console/shared/TableShell";
import { Th } from "@/components/console/shared/Th";
import { type Props } from "@/types/console/overview";
import { MobileVersions } from "./MobileVersions";

export function VersionsTable({
    versions,
    installsUnavailable,
    installsLoading,
    onOpenVersion,
    onOpenReleases,
}: Props) {
    const split = versions.some((v) => v.installs?.split);
    const unattributed = versions.reduce((n, v) => n + (v.installs?.unattributed ?? 0), 0);

    return (
        <section>
            <SectionHeader
                title="Versions"
                description="Each store build, with the phones running it. Phones are counted when the app checks for updates at launch."
                action={
                    <button
                        type="button"
                        onClick={onOpenReleases}
                        className="focus-ring rounded text-sm font-medium text-foreground underline-offset-4 hover:underline"
                    >
                        All releases
                    </button>
                }
            />
            {installsUnavailable ? (
                <p className="mt-2 text-sm text-destructive">
                    Install counts could not be read: {installsUnavailable}
                </p>
            ) : null}
            <div className="mt-3">
                {versions.length ? (
                    <>
                        <MobileVersions
                            versions={versions}
                            onOpenVersion={onOpenVersion}
                        />
                        <div className="hidden sm:block">
                            <TableShell
                                label="App versions"
                                minWidth={760}
                            >
                                <thead className="border-b border-border">
                                    <tr>
                                        <Th>Version</Th>
                                        {split ? (
                                            <>
                                                <Th align="right">Android</Th>
                                                <Th align="right">iOS</Th>
                                            </>
                                        ) : null}
                                        <Th align="right">Phones</Th>
                                        <Th align="right">Opened today</Th>
                                        <Th>Patches</Th>
                                        <Th />
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {versions.map((v) => (
                                        <VersionRowView
                                            key={v.key}
                                            row={v}
                                            split={split}
                                            loading={installsLoading}
                                            onOpen={() => onOpenVersion(v)}
                                        />
                                    ))}
                                </tbody>
                            </TableShell>
                        </div>
                    </>
                ) : (
                    <EmptyCard title="No store builds yet">
                        Register the build you ship with <Code>soroq release android</Code> or{" "}
                        <Code>soroq release ios</Code>. Patches are published against it.
                    </EmptyCard>
                )}
            </div>
            {unattributed > 0 ? (
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Phones includes {formatCount(unattributed)} counted before installs were split
                    by platform. Each moves to Android or iOS the next time the app is opened on it.
                </p>
            ) : null}
        </section>
    );
}
