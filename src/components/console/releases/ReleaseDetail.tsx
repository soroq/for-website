import { formatCount } from "@/components/console/helpers/model";
import { PatchesTable } from "@/components/console/patches/PatchesTable";
import { Fact } from "@/components/console/releases/Fact";
import { RegistrationCard } from "@/components/console/releases/RegistrationCard";
import { EmptyCard } from "@/components/console/shared/EmptyCard";
import { PlatformChips } from "@/components/console/shared/PlatformChips";
import { SectionHeader } from "@/components/console/shared/SectionHeader";
import type { ReleaseDetailProps } from "@/types/console/releases/ReleaseDetail";
import { ArrowLeft } from "lucide-react";

export function ReleaseDetail({
    version,
    patchRows,
    onBack,
    onInspect,
    onRollback,
}: ReleaseDetailProps) {
    const installs = version.installs;
    const releaseIds = new Set(version.releases.map((r) => r.id));
    const rows = patchRows.filter((r) => releaseIds.has(r.patch.releaseId));

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
            <div>
                <button
                    type="button"
                    onClick={onBack}
                    className="focus-ring inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    All releases
                </button>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-semibold tracking-tight">{version.version}</h2>
                    {version.disambiguator ? (
                        <span className="font-mono text-xs text-muted-foreground">
                            {version.disambiguator}
                        </span>
                    ) : null}
                    <PlatformChips platforms={version.platforms} />
                    {version.channel !== "stable" ? (
                        <span className="text-xs text-muted-foreground">
                            {version.channel} channel
                        </span>
                    ) : null}
                </div>
            </div>

            <section className="rounded-lg border border-border bg-card p-5">
                {installs ? (
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
                        {installs.split ? (
                            <>
                                <Fact
                                    label="Android phones"
                                    value={formatCount(installs.android?.devices ?? 0)}
                                />
                                <Fact
                                    label="iPhones"
                                    value={formatCount(installs.ios?.devices ?? 0)}
                                />
                            </>
                        ) : null}
                        <Fact
                            label="Phones"
                            value={formatCount(installs.total)}
                            sub={
                                installs.unattributed
                                    ? `incl. ${formatCount(installs.unattributed)} not yet attributed`
                                    : undefined
                            }
                        />
                        <Fact
                            label="Opened today"
                            value={formatCount(installs.active24h)}
                        />
                        <Fact
                            label="Opened this week"
                            value={formatCount(installs.active7d)}
                        />
                    </dl>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        No phone has checked in on this build yet. Phones appear the first time it
                        is opened.
                    </p>
                )}
            </section>

            <section>
                <SectionHeader
                    title="Registrations"
                    description="The store build as registered for each platform."
                />
                <div className="mt-3 grid gap-3 lg:grid-cols-2">
                    {version.releases.map((release) => (
                        <RegistrationCard
                            key={release.id}
                            release={release}
                        />
                    ))}
                </div>
            </section>

            <section>
                <SectionHeader
                    title="Patches"
                    description="Published on this build, newest first."
                />
                <div className="mt-3">
                    {rows.length ? (
                        <PatchesTable
                            rows={rows}
                            onInspect={onInspect}
                            onRollback={onRollback}
                        />
                    ) : (
                        <EmptyCard title="No patches on this build yet" />
                    )}
                </div>
            </section>
        </div>
    );
}
