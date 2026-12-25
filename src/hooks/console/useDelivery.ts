import { healthOf, rate } from "@/components/console/helpers/health";
import { type Filter, type PatchDeliveryRow, type Props } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import { useEffect, useMemo, useState } from "react";

export function useDelivery(view: Props["view"], ready: boolean) {
    const [inlineDetails, setInlineDetails] = useState(false);
    useEffect(() => {
        const wide = window.matchMedia("(min-width: 80rem)");
        const update = () => setInlineDetails(wide.matches);
        update();
        wide.addEventListener("change", update);

        return () => wide.removeEventListener("change", update);
    }, []);

    const [filter, setFilter] = useState<Filter>("all");
    const [query, setQuery] = useState("");
    const [selectedPatchId, setSelectedPatchId] = useState("");
    const rows = view.rows;

    const releases = useMemo(() => {
        const map = new Map<string, PatchDeliveryRow[]>();

        for (const row of rows) {
            const key = row.releaseId || "release not recorded";
            const group = map.get(key);
            if (group) group.push(row);
            else map.set(key, [row]);
        }

        const list = [...map.entries()].map(([release, patches]) => ({
            release,
            patches: [...patches].sort((a, b) => a.patchNumber - b.patchNumber),
            failing: patches.some((p) => healthOf(p) === "failing"),
            latest: patches.reduce((max, p) => Math.max(max, p.patchNumber), 0),
        }));

        return list.sort(
            (a, b) =>
                Number(b.failing) - Number(a.failing) ||
                b.latest - a.latest ||
                a.release.localeCompare(b.release),
        );
    }, [rows]);

    const counts = useMemo(() => {
        const c: Record<Health, number> = { failing: 0, healthy: 0, silent: 0, rolledBack: 0 };
        for (const row of rows) c[healthOf(row)]++;

        return c;
    }, [rows]);

    const q = query.trim().toLowerCase();

    const filtered = rows.filter((row) => {
        const h = healthOf(row);
        if (filter !== "all" && h !== filter) return false;

        return (
            !q ||
            row.releaseId.toLowerCase().includes(q) ||
            row.patchId.toLowerCase().includes(q) ||
            `#${row.patchNumber}` === q ||
            String(row.patchNumber) === q
        );
    });

    const orderedFiltered = filtered.sort(
        (a, b) =>
            Number(healthOf(b) === "failing") - Number(healthOf(a) === "failing") ||
            a.releaseId.localeCompare(b.releaseId) ||
            b.patchNumber - a.patchNumber,
    );

    const selected = rows.find((row) => row.patchId === selectedPatchId) ?? null;
    const overall = rate(view.totals.successfulDevices, view.totals.failedDevices);
    const failingLive = rows.filter((r) => healthOf(r) === "failing");

    const verdict = (() => {
        if (!ready) return null;
        if (failingLive.length)
            return {
                tone: "failing" as const,
                text:
                    failingLive.length === 1
                        ? "1 live patch is failing on devices"
                        : `${failingLive.length} live patches are failing on devices`,
            };
        if (view.totals.observedPatches)
            return { tone: "healthy" as const, text: "No failures reported on live patches" };

        return {
            tone: "silent" as const,
            text: view.totals.patches
                ? "No device has reported on these patches yet"
                : "No patches published for this app yet",
        };
    })();

    return {
        inlineDetails,
        filter,
        setFilter,
        query,
        setQuery,
        selectedPatchId,
        setSelectedPatchId,
        rows,
        releases,
        counts,
        orderedFiltered,
        selected,
        overall,
        failingLive,
        verdict,
    };
}
