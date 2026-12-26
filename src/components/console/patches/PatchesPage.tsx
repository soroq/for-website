import { PatchesTable } from "@/components/console/patches/PatchesTable";
import { Code } from "@/components/console/shared/Code";
import { EmptyCard } from "@/components/console/shared/EmptyCard";
import { Button } from "@/components/ui/button";
import { PAGE } from "@/constants/console/patches";
import { type Status } from "@/types/console/patches";
import type { PatchesPageProps } from "@/types/console/patches/PatchesPage";
import { useMemo, useState } from "react";
import { PatchFilters } from "./PatchFilters";

export function PatchesPage({
    rows,
    versions,
    loading,
    error,
    onInspect,
    onRollback,
}: PatchesPageProps) {
    const [version, setVersion] = useState("");
    const [platform, setPlatform] = useState("");
    const [status, setStatus] = useState<Status>("all");
    const [channel, setChannel] = useState("");
    const [limit, setLimit] = useState(PAGE);
    const channels = useMemo(() => [...new Set(rows.map((r) => r.patch.channel))].sort(), [rows]);
    const platforms = useMemo(() => [...new Set(rows.map((r) => r.platform))].sort(), [rows]);
    const versionLabels = useMemo(() => [...new Set(versions.map((v) => v.version))], [versions]);

    const shown = rows.filter(
        (r) =>
            (!version || r.version === version) &&
            (!platform || r.platform === platform) &&
            (!channel || r.patch.channel === channel) &&
            (status === "all" ||
                (status === "live" && !r.patch.rolledBack) ||
                (status === "failing" && r.health === "failing") ||
                (status === "rolledBack" && r.patch.rolledBack)),
    );

    const filtered = Boolean(version || platform || channel || status !== "all");
    const visible = shown.slice(0, limit);

    const setFilter =
        <T,>(set: (value: T) => void) =>
        (value: T) => {
            set(value);
            setLimit(PAGE);
        };

    function renderResults() {
        if (loading && !rows.length)
            return <div className="h-40 animate-pulse rounded-lg border border-border bg-card" />;
        if (shown.length)
            return (
                <div className="grid gap-2">
                    <PatchesTable
                        rows={visible}
                        onInspect={onInspect}
                        onRollback={onRollback}
                    />
                    {shown.length > visible.length ? (
                        <Button
                            type="button"
                            variant="outline"
                            className="h-9 w-full border-border bg-card text-foreground hover:bg-secondary"
                            onClick={() => setLimit((n) => n + PAGE)}
                        >
                            Show {Math.min(PAGE, shown.length - visible.length)} more of{" "}
                            {shown.length - visible.length}
                        </Button>
                    ) : null}
                </div>
            );
        if (rows.length) return <EmptyCard title="No patches match these filters" />;

        return (
            <EmptyCard title="No patches yet">
                Publish to 10% of devices from your app folder with{" "}
                <Code>soroq patch --platforms=android --rollout 10</Code> or{" "}
                <Code>soroq patch --platforms=ios --rollout 10</Code>.
            </EmptyCard>
        );
    }

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
            {error ? (
                <p className="text-sm text-destructive">Patches could not be loaded: {error}</p>
            ) : null}
            {rows.length ? (
                <PatchFilters
                    version={version}
                    setFilter={setFilter}
                    setVersion={setVersion}
                    versionLabels={versionLabels}
                    platforms={platforms}
                    platform={platform}
                    setPlatform={setPlatform}
                    status={status}
                    setStatus={setStatus}
                    channels={channels}
                    channel={channel}
                    setChannel={setChannel}
                    filtered={filtered}
                    setLimit={setLimit}
                    shown={shown}
                    rows={rows}
                />
            ) : null}
            {renderResults()}
        </div>
    );
}
