import { platformName } from "@/components/console/helpers/model";
import { Button } from "@/components/ui/button";
import { PAGE, selectClass } from "@/constants/console/patches";
import { type Status } from "@/types/console/patches";
import type { PatchFiltersProps } from "@/types/console/patches/PatchFilters";
import type { VersionFilterProps } from "@/types/console/patches/VersionFilter";

export function PatchFilters({
    version,
    setFilter,
    setVersion,
    versionLabels,
    platforms,
    platform,
    setPlatform,
    status,
    setStatus,
    channels,
    channel,
    setChannel,
    filtered,
    setLimit,
    shown,
    rows,
}: PatchFiltersProps) {
    return (
        <div className="flex flex-wrap items-end gap-3">
            <VersionFilter
                version={version}
                setVersion={setFilter(setVersion)}
                versionLabels={versionLabels}
            />{" "}
            {platforms.length > 1 ? (
                <label className="grid gap-1 text-xs text-muted-foreground">
                    Platform
                    <select
                        value={platform}
                        onChange={(e) => setFilter(setPlatform)(e.target.value)}
                        className={selectClass}
                    >
                        <option value="">All platforms</option>
                        {platforms.map((p) => (
                            <option
                                key={p}
                                value={p}
                            >
                                {platformName(p)}
                            </option>
                        ))}
                    </select>
                </label>
            ) : null}
            <label className="grid gap-1 text-xs text-muted-foreground">
                Status
                <select
                    value={status}
                    onChange={(e) => setFilter(setStatus)(e.target.value as Status)}
                    className={selectClass}
                >
                    <option value="all">All</option>
                    <option value="live">Live</option>
                    <option value="failing">Failing on devices</option>
                    <option value="rolledBack">Rolled back</option>
                </select>
            </label>
            {channels.length > 1 ? (
                <label className="grid gap-1 text-xs text-muted-foreground">
                    Channel
                    <select
                        value={channel}
                        onChange={(e) => setFilter(setChannel)(e.target.value)}
                        className={selectClass}
                    >
                        <option value="">All channels</option>
                        {channels.map((c) => (
                            <option
                                key={c}
                                value={c}
                            >
                                {c}
                            </option>
                        ))}
                    </select>
                </label>
            ) : null}
            {filtered ? (
                <Button
                    type="button"
                    variant="outline"
                    className="h-9 border-border bg-card px-3 text-foreground hover:bg-secondary"
                    onClick={() => {
                        setVersion("");
                        setPlatform("");
                        setStatus("all");
                        setChannel("");
                        setLimit(PAGE);
                    }}
                >
                    Clear filters
                </Button>
            ) : null}
            <p className="ml-auto self-center text-xs text-muted-foreground">
                {filtered ? `${shown.length} of ${rows.length}` : rows.length}{" "}
                {rows.length === 1 ? "patch" : "patches"}
            </p>
        </div>
    );
}

function VersionFilter({ version, setVersion, versionLabels }: VersionFilterProps) {
    return (
        <label className="grid gap-1 text-xs text-muted-foreground">
            Version
            <select
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className={selectClass}
            >
                <option value="">All versions</option>
                {versionLabels.map((v) => (
                    <option
                        key={v}
                        value={v}
                    >
                        {v}
                    </option>
                ))}
            </select>
        </label>
    );
}
