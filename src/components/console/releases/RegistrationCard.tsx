import { formatDateTime, platformName } from "@/components/console/helpers/model";
import { CopyButton } from "@/components/shared/commands/CopyButton";
import { type Release } from "@/types/console/model";

export function RegistrationCard({ release }: { release: Release }) {
    const rows = (
        [
            ["Release id", release.id],
            ["Engine", release.engineRevision],
            ["Toolchain", release.toolchainId],
            ["Runtime", release.runtimeId],
            ["Flutter", release.flutterRevision],
            ["Architecture", release.arch],
        ] as Array<[string, string]>
    ).filter(([, value]) => value);

    return (
        <div className="rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
                <p className="text-sm font-semibold">
                    {platformName(release.platform, release.platformRaw)}
                </p>
                <p className="text-xs text-muted-foreground">
                    Registered {formatDateTime(release.createdAt)}
                </p>
            </div>
            <dl className="grid gap-px bg-border sm:grid-cols-2">
                {rows.map(([label, value]) => (
                    <div
                        key={label}
                        className="min-w-0 bg-card px-4 py-2.5"
                    >
                        <dt className="text-xs text-muted-foreground">{label}</dt>
                        <dd className="mt-0.5 flex min-w-0 items-center gap-1.5">
                            <span
                                className="truncate font-mono text-xs"
                                title={value}
                            >
                                {value}
                            </span>
                            {label === "Release id" || label === "Runtime" ? (
                                <CopyButton
                                    value={value}
                                    label={`Copy ${label.toLowerCase()}`}
                                />
                            ) : null}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
